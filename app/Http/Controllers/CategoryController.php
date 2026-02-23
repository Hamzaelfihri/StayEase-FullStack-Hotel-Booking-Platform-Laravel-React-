<?php

namespace App\Http\Controllers;

use App\Models\Category;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\DB;

class CategoryController extends Controller
{
    public function index()
    {
        $pagination_no_per_page = env('PAGINATION_NO_PER_PAGE', 10);

        $categories = DB::table('categories')
            ->paginate($pagination_no_per_page);

        return Inertia::render('Categories/Index', ['categories' => $categories]);
    }

    public function create()
    {
        return Inertia::render('Categories/Create');
    }

    public function store(Request $request)
    {
        $this->validate($request, [
            'name'  => 'required|min:2|max:150',
            'price' => 'required|integer|gt:0',
        ]);

        Category::create($request->all());
        return redirect()->route('admin.categories.index');
    }

    public function edit(Category $category)
    {
        return Inertia::render('Categories/Edit', ['category' => $category]);
    }

    public function update($id, Request $request)
    {
        $this->validate($request, [
            'name'  => 'required|min:2|max:150',
            'price' => 'required|integer|gt:0',
        ]);

        Category::find($id)->update($request->all());
        return redirect()->route('admin.categories.index');
    }

    public function destroy($id)
    {
        Category::find($id)->delete();
        return redirect()->route('admin.categories.index');
    }
}