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

        # Edit (Update title)
        edit_page = self.client.get(reverse('edit_task', args=[task.id]))
        self.assertEqual(edit_page.status_code, 200)
        edit_res = self.client.post(reverse('edit_task', args=[task.id]), {'title': 'Build Updated To-Do App'})
        self.assertRedirects(edit_res, reverse('task_list'))
        task.refresh_from_db()
        self.assertEqual(task.title, 'Build Updated To-Do App')

        # Toggle completion (Update)
        toggle_res = self.client.get(reverse('toggle_task', args=[task.id]))
        self.assertRedirects(toggle_res, reverse('task_list'))
        task.refresh_from_db()
        self.assertTrue(task.completed)

        # Delete
        delete_res = self.client.get(reverse('delete_task', args=[task.id]))
        self.assertRedirects(delete_res, reverse('task_list'))
        self.assertEqual(Task.objects.count(), 0)

    def test_missing_task_returns_404(self):
        res = self.client.get(reverse('toggle_task', args=[9999]))
        self.assertEqual(res.status_code, 404)

    def test_static_css_is_discoverable(self):
        path = finders.find('todo/style.css')
        self.assertIsNotNone(path)
