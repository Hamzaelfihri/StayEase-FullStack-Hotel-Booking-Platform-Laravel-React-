<?php

namespace App\Http\Controllers;

use App\Models\Category;
use App\Models\Room;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\DB;

class RoomController extends Controller
{
    public function index()
    {
        $pagination_no_per_page = env('PAGINATION_NO_PER_PAGE', 10);

        $rooms_with_categories = DB::table('rooms')
            ->select('rooms.id', DB::raw('rooms.name, is_view, floor, no_places, categories.name as category_name'))
            ->leftJoin('categories', 'rooms.category_id', '=', 'categories.id')
            ->paginate($pagination_no_per_page);

        return Inertia::render('Rooms/Index', ['rooms' => $rooms_with_categories]);
    }

    public function create()
    {
        $categories = Category::query()->get(['id', 'name'])
            ->map(function ($cat) {
                return ['value' => $cat->id, 'label' => $cat->name];
            })->toArray();

        return Inertia::render('Rooms/Create', ['categories' => $categories]);
    }

    public function store(Request $request)
    {
        $this->validate($request, [
            'name'        => 'required|min:2|max:150',
            'floor'       => 'required|integer|gt:0',
            'no_places'   => 'required|integer|gt:0',
            'category_id' => 'required',
            'note'        => 'required|max:255',
        ]);

        Room::create($request->all());
        return redirect()->route('admin.rooms.index');
    }

    public function edit(Room $room)
    {
        $categories = Category::query()->get(['id', 'name'])
            ->map(function ($cat) {
                return ['value' => $cat->id, 'label' => $cat->name];
            })->toArray();

        return Inertia::render('Rooms/Edit', ['room' => $room, 'categories' => $categories]);
    }

    public function update($id, Request $request)
    {
        $this->validate($request, [
            'name'        => 'required|min:2|max:150',
            'is_view'     => 'required|integer',
            'floor'       => 'required|integer|gt:0',
            'no_places'   => 'required|integer|gt:0',
            'category_id' => 'required',
            'note'        => 'required|max:255',
        ]);

        Room::find($id)->update($request->all());
        return redirect()->route('admin.rooms.index');
    }

    public function destroy($id)
    {
        Room::find($id)->delete();
        return redirect()->route('admin.rooms.index');
    }
}