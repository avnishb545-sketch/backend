from django.contrib.staticfiles import finders
from django.test import TestCase
from django.urls import reverse

from .models import Task


class TaskModelAndCrudTests(TestCase):
    def test_task_creation_defaults_and_str(self):
        task = Task.objects.create(title='Read Django Docs')
        self.assertFalse(task.completed)
        self.assertEqual(str(task), 'Read Django Docs')

    def test_crud_flow_and_modular_templates(self):
        # Read empty list (verifies extends + includes render cleanly)
        list_res = self.client.get(reverse('task_list'))
        self.assertEqual(list_res.status_code, 200)
        self.assertContains(list_res, 'Django To-Do (Exp 15)')
        self.assertContains(list_res, 'No tasks yet.')
        self.assertContains(list_res, '/static/todo/style.css')

        # Create via POST
        add_res = self.client.post(reverse('add_task'), {'title': 'Build To-Do App'})
        self.assertRedirects(add_res, reverse('task_list'))
        task = Task.objects.get(title='Build To-Do App')
        self.assertFalse(task.completed)

        # Blank title is rejected safely
        blank_res = self.client.post(reverse('add_task'), {'title': '   '})
        self.assertEqual(blank_res.status_code, 200)
        self.assertContains(blank_res, 'Please enter a valid task title.')

        # Toggle completion (Update status)
        toggle_res = self.client.get(reverse('toggle_task', args=[task.id]))
        self.assertRedirects(toggle_res, reverse('task_list'))
        task.refresh_from_db()
        self.assertTrue(task.completed)

        # Edit title (GET + invalid POST + valid POST)
        edit_get = self.client.get(reverse('edit_task', args=[task.id]))
        self.assertEqual(edit_get.status_code, 200)
        self.assertContains(edit_get, 'Build To-Do App')

        edit_blank = self.client.post(reverse('edit_task', args=[task.id]), {'title': '   '})
        self.assertEqual(edit_blank.status_code, 200)
        self.assertContains(edit_blank, 'Please enter a valid task title.')

        edit_post = self.client.post(reverse('edit_task', args=[task.id]), {'title': 'Build Dockerized To-Do App'})
        self.assertRedirects(edit_post, reverse('task_list'))
        task.refresh_from_db()
        self.assertEqual(task.title, 'Build Dockerized To-Do App')

        # Delete
        delete_res = self.client.get(reverse('delete_task', args=[task.id]))
        self.assertRedirects(delete_res, reverse('task_list'))
        self.assertEqual(Task.objects.count(), 0)

    def test_missing_task_returns_404(self):
        res = self.client.get(reverse('toggle_task', args=[9999]))
        self.assertEqual(res.status_code, 404)
        edit_res = self.client.get(reverse('edit_task', args=[9999]))
        self.assertEqual(edit_res.status_code, 404)

    def test_static_css_is_discoverable(self):
        path = finders.find('todo/style.css')
        self.assertIsNotNone(path)
