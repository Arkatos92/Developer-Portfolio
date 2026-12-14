from rest_framework import viewsets
from .models import Skill, Project
from .serializer import SkillSerializer, ProjectSerializer
from rest_framework.decorators import api_view, throttle_classes
from rest_framework.throttling import ScopedRateThrottle
from rest_framework.response import Response
from rest_framework import status
from .serializer import ContactMessageSerializer


class SkillViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Skill.objects.all()
    serializer_class = SkillSerializer

class ProjectViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Project.objects.all()
    serializer_class = ProjectSerializer

class ContactThrottle(ScopedRateThrottle):
    def allow_request(self, request, view):
        view.throttle_scope = 'contact'
        return super().allow_request(request, view)

@api_view(['POST'])
@throttle_classes([ContactThrottle])
def send_message(request):
    serializer = ContactMessageSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response({'success': True, 'message': 'Nachricht erfolgreich gespeichert!'}, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)