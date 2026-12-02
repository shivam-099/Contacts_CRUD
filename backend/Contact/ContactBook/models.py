from django.db import models

# Create your models here.
class Person(models.Model):
    firstName = models.CharField(max_length=200, unique=True)
    surName = models.CharField(max_length=200)
    number = models.IntegerField(unique=True)
    email = models.EmailField()
    address = models.CharField(max_length=300, null=True, blank=True)
    # image = models.ImageField(upload_to="person/", null=True, blank=True)

    def __str__(self):
        return self.firstName

