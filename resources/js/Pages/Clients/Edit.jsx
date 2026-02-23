import React from "react";
import Authenticated from "@/Layouts/Authenticated";
import { Head, useForm, usePage, Link } from "@inertiajs/inertia-react";

export default function ClientsEdit(props) {
    const { client } = usePage().props;
    const { data, setData, put, errors } = useForm({
        name: client.name || "", identification: client.identification || "", address: client.address || "", telephone: client.telephone || "", email: client.email || "",
    });

    function handleSubmit(e) {
        e.preventDefault();
        put(route("admin.clients.update", client.id));
    }

    return (
        <Authenticated auth={props.auth} errors={props.errors} header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Edit client</h2>}>
            <Head title="Clients" />
            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg">
                        <div className="p-6 bg-white border-b border-gray-200">
                            <div className="flex items-center justify-between mb-6">
                                <Link className="px-6 py-2 text-white bg-blue-500 rounded-md" href={route("admin.clients.index")}>Back</Link>
                            </div>
                            <form onSubmit={handleSubmit}>
                                <div className="flex flex-col">
                                    {[{label:"Name",name:"name",type:"text"},{label:"Identification",name:"identification",type:"text"},{label:"Address",name:"address",type:"text"},{label:"Telephone",name:"telephone",type:"text"},{label:"Email",name:"email",type:"email"}].map(f => (
                                        <div className="mb-4" key={f.name}>
                                            <label>{f.label}</label>
                                            <input type={f.type} className="w-full px-4 py-2 border" name={f.name} value={data[f.name]} onChange={e => setData(f.name, e.target.value)} />
                                            <span className="text-red-600">{errors[f.name]}</span>
                                        </div>
                                    ))}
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