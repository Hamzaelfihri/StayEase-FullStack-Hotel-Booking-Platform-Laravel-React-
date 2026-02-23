import React, { useState } from "react";
import Authenticated from "@/Layouts/Authenticated";
import { Head, useForm, usePage, Link } from "@inertiajs/inertia-react";
import Select from "react-select";

export default function RoomsEdit(props) {
    const { room } = usePage().props;
    const { data, setData, put, errors } = useForm({
        name: room.name || "", is_view: room.is_view || 0, floor: room.floor || "", no_places: room.no_places || "", category_id: room.category_id || "", note: room.note || "",
    });
    const [selectedOption, setSelectedOption] = useState(null);

    const categorySearch = (options, value, tempObj = {}) => {
        if (options && value != null) {
            options.find(node => {
                if (node.value === value) { tempObj.found = node; return node; }
                return categorySearch(node.options, value, tempObj);
            });
            if (tempObj.found) return tempObj.found;
        }
        return undefined;
    };

    if (selectedOption !== null) data.category_id = selectedOption.value;

    function handleSubmit(e) {
        e.preventDefault();
        put(route("admin.rooms.update", room.id));
    }

    return (
        <Authenticated auth={props.auth} errors={props.errors} header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Edit room</h2>}>
            <Head title="Rooms" />
            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg">
                        <div className="p-6 bg-white border-b border-gray-200">
                            <div className="flex items-center justify-between mb-6">
                                <Link className="px-6 py-2 text-white bg-blue-500 rounded-md" href={route("admin.rooms.index")}>Back</Link>
                            </div>
                            <form onSubmit={handleSubmit}>
                                <div className="flex flex-col">
                                    <div className="mb-4">
                                        <label>Name</label>
                                        <input type="text" className="w-full px-4 py-2 border" name="name" value={data.name} onChange={e => setData("name", e.target.value)} />
                                        <span className="text-red-600">{errors.name}</span>
                                    </div>
                                    <div className="mb-4">
                                        <label>Is view </label>
                                        <input type="checkbox" className="py-2 ml-2" name="is_view" defaultChecked={data.is_view === 1} onChange={e => setData("is_view", e.target.checked ? 1 : 0)} />
                                        <span className="text-red-600">{errors.is_view}</span>
                                    </div>
                                    <div className="mb-4">
                                        <label>Floor</label>
                                        <input type="text" className="w-full px-4 py-2 border" name="floor" value={data.floor} onChange={e => setData("floor", e.target.value)} />
                                        <span className="text-red-600">{errors.floor}</span>
                                    </div>
                                    <div className="mb-4">
                                        <label>No places</label>
                                        <input type="text" className="w-full px-4 py-2 border" name="no_places" value={data.no_places} onChange={e => setData("no_places", e.target.value)} />
                                        <span className="text-red-600">{errors.no_places}</span>
                                    </div>
                                    <div className="mb-4">
                                        <label>Category</label>
                                        <Select options={props.categories} value={categorySearch(props.categories, data.category_id)} onChange={setSelectedOption} name="category_id" />
                                        <span className="text-red-600">{errors.category_id}</span>
                                    </div>
                                    <div className="mb-4">
                                        <label>Note</label>
                                        <textarea className="w-full rounded border px-4 py-2" name="note" value={data.note} onChange={e => setData("note", e.target.value)} />
                                        <span className="text-red-600">{errors.note}</span>
                                    </div>
                                </div>
                                <div className="mt-4">
                                    <button type="submit" className="px-6 py-2 font-bold text-white bg-green-500 rounded">Update</button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </Authenticated>
    );
}