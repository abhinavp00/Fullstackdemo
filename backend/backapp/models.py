from django.db import models

class Paitent(models.Model):
    first_name=models.CharField(max_length=250)
    last_name=models.CharField(max_length=250)
    gender = models.CharField(max_length=50)
    dob = models.DateField()
    phone_number = models.IntegerField()
    email = models.EmailField()

    def __str__(self):
        return self.first_name

