import React, { useState } from "react";
import Authenticated from "@/Layouts/Authenticated";
import { Head, useForm, usePage, Link } from "@inertiajs/inertia-react";
import Select from "react-select";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

export default function ReservationsEdit(props) {
    const { reservation } = usePage().props;
    const { data, setData, put, errors } = useForm({
        client_id: reservation.client_id || "", room_id: reservation.room_id || "", date: reservation.date || "", no_days: reservation.no_days || "", no_persons: reservation.no_persons || "",
    });
    const [selectedOptionClient, setSelectedOptionClient] = useState(null);
    const [selectedOptionRoom, setSelectedOptionRoom] = useState(null);
    const [startDate, setStartDate] = useState(new Date(data.date));

    const selectValueSearch = (options, value, tempObj = {}) => {
        if (options && value != null) {
            options.find(node => {
                if (node.value === value) { tempObj.found = node; return node; }
                return selectValueSearch(node.options, value, tempObj);
            });
            if (tempObj.found) return tempObj.found;
        }
        return undefined;
    };

    if (selectedOptionClient !== null) data.client_id = selectedOptionClient.value;
    if (selectedOptionRoom !== null) data.room_id = selectedOptionRoom.value;

    function handleSubmit(e) {
        e.preventDefault();
        data.date = startDate;
        put(route("admin.reservations.update", reservation.id));
    }

    return (
        <Authenticated auth={props.auth} errors={props.errors} header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Edit reservation</h2>}>
            <Head title="Reservations" />
            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg">
                        <div className="p-6 bg-white border-b border-gray-200">
                            <div className="flex items-center justify-between mb-6">
                                <Link className="px-6 py-2 text-white bg-blue-500 rounded-md" href={route("admin.reservations.index")}>Back</Link>
                            </div>
                            <form onSubmit={handleSubmit}>
                                <div className="flex flex-col gap-4">
                                    <div>
                                        <label>Client</label>
                                        <Select options={props.clients} value={selectValueSearch(props.clients, data.client_id)} onChange={setSelectedOptionClient} name="client_id" />
                                        <span className="text-red-600">{errors.client_id}</span>
                                    </div>
                                    <div>
                                        <label>Room</label>
                                        <Select options={props.rooms} value={selectValueSearch(props.rooms, data.room_id)} onChange={setSelectedOptionRoom} name="room_id" />
                                        <span className="text-red-600">{errors.room_id}</span>
                                    </div>
                                    <div>
                                        <label>Date</label>
                                        <DatePicker dateFormat="dd/MM/yyyy" selected={startDate} onChange={date => setStartDate(date)} isClearable className="border px-4 py-2 w-full" />
                                        <span className="text-red-600">{errors.date}</span>
                                    </div>
                                    <div>
                                        <label>No days</label>
                                        <input type="text" className="w-full px-4 py-2 border" name="no_days" value={data.no_days} onChange={e => setData("no_days", e.target.value)} />
                                        <span className="text-red-600">{errors.no_days}</span>
                                    </div>
                                    <div>
                                        <label>No persons</label>
                                        <input type="text" className="w-full px-4 py-2 border" name="no_persons" value={data.no_persons} onChange={e => setData("no_persons", e.target.value)} />
                                        <span className="text-red-600">{errors.no_persons}</span>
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