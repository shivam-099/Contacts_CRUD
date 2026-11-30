from django.shortcuts import render
from rest_framework import viewsets
from .serializer import PersonSerializer
from .models import *

# Create your views here.
class PersonViewSet (viewsets.ModelViewSet):
    serializer_class = PersonSerializer
    queryset = Person.objects.all()