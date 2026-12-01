from django.shortcuts import get_object_or_404, redirect, render
from .models import Task


def task_list(request):
    tasks = Task.objects.all().order_by('-created_at')
    completed_count = sum(1 for t in tasks if t.completed)
    context = {
        'tasks': tasks,
        'total_count': len(tasks),
        'completed_count': completed_count,
    }
    return render(request, 'todo/task_list.html', context)


def add_task(request):
    if request.method == 'POST':
        title = (request.POST.get('title') or '').strip()
        if title:
            Task.objects.create(title=title)
            return redirect('task_list')
        return render(
            request,
            'todo/add_task.html',
            {'error': 'Please enter a valid task title.'},
        )
    return render(request, 'todo/add_task.html')


def edit_task(request, task_id):
    task = get_object_or_404(Task, id=task_id)
    if request.method == 'POST':
        title = (request.POST.get('title') or '').strip()
        if title:
            task.title = title
            task.save(update_fields=['title'])
            return redirect('task_list')
        return render(
            request,
            'todo/edit_task.html',
            {'task': task, 'error': 'Please enter a valid task title.'},
        )
    return render(request, 'todo/edit_task.html', {'task': task})


def toggle_task(request, task_id):
    task = get_object_or_404(Task, id=task_id)
    task.completed = not task.completed
    task.save()
    return redirect('task_list')


def delete_task(request, task_id):
    task = get_object_or_404(Task, id=task_id)
    task.delete()
    return redirect('task_list')
