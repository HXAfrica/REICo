import { Head, usePage } from '@inertiajs/react';
import Th from '../../components/ui/th';


export default function List({ allData }) {
    // const { participants } = usePage().props;
    // console.log(allData);
    return (
        <>
            <Head title="Participants" />
            <div className="h-full  p-4">
                <div className="">
                    <div className="relative aspect-video overflow-hidden border-sidebar-border/70 dark:border-sidebar-border">




                        <div className="max-w-[85rem] py-4 lg:py-6 mx-auto">

                            <div className="flex flex-col">
                                <div className="-m-1.5 overflow-x-auto">
                                    <div className="p-1.5 min-w-full inline-block align-middle">
                                        <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">

                                            <div className="px-6 py-4 grid gap-3 md:flex md:justify-between md:items-center border-b border-gray-200">
                                                <div>
                                                    <div className="mx-auto max-w-7xl ">
                                                        <h1 className="text-3xl font-bold tracking-tight text-gray-900">Participants</h1>
                                                    </div>
                                                    <p className="text-sm text-gray-600">Add new participant, edit and more.</p>
                                                </div>
                                                <div>
                                                    <div className="inline-flex gap-x-2">
                                                        <div className="relative max-w-lg mx-auto">
                                                            <form>

                                                                <button type="submit" className="absolute inset-y-0 left-0 pl-3 flex items-center">
                                                                    <svg className="h-5 w-5 text-gray-500" viewBox="0 0 24 24" fill="none">
                                                                        <path d="M21 21L15 15M17 10C17 13.866 13.866 17 10 17C6.13401 17 3 13.866 3 10C3 6.13401 6.13401 3 10 3C13.866 3 17 6.13401 17 10Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                                                                    </svg>
                                                                </button>
                                                                <input
                                                                    name="search"
                                                                    className="w-full border rounded-md pl-10 pr-4 py-2 focus:border-blue-500 focus:outline-none focus:shadow-outline"
                                                                    type="text"
                                                                    placeholder="Search"
                                                                />
                                                            </form>
                                                        </div>

                                                    </div>
                                                </div>
                                            </div>



                                            <table className="min-w-full divide-y divide-gray-200">
                                                <thead className="bg-gray-50">
                                                    <tr>
                                                        <th scope="col" className="ps-6 py-3 text-start">
                                                            <label for="hs-at-with-checkboxes-main" className="flex">
                                                                <input type="checkbox" className="shrink-0 border-gray-300 rounded text-blue-600 focus:ring-blue-500 disabled:opacity-50 disabled:pointer-events-none" id="hs-at-with-checkboxes-main" />
                                                                <span className="sr-only">Checkbox</span>
                                                            </label>
                                                        </th>
                                                        <Th>Name</Th>
                                                        <Th className="justify-start">Email</Th>
                                                        <Th className="justify-start">Phone</Th>
                                                        <Th className="justify-start">Action</Th>
                                                        <th scope="col" className="px-6 py-3 text-end"></th>
                                                    </tr>
                                                </thead>

                                                <tbody className="divide-y divide-gray-200">

                                                    {allData.map((participant) => (
                                                        <tr key={participant.id}>
                                                            <td className="ps-6 py-4 whitespace-nowrap">
                                                                <label for={`hs-at-with-checkboxes-${participant.id}`} className="flex">
                                                                    <input type="checkbox" className="shrink-0 border-gray-300 rounded text-blue-600 focus:ring-blue-500 disabled:opacity-50 disabled:pointer-events-none" id={`hs-at-with-checkboxes-${participant.id}`} />
                                                                    <span className="sr-only">Checkbox</span>
                                                                </label>
                                                            </td>
                                                            <td className="ps-6 py-4 whitespace-nowrap">{participant.name}</td>
                                                            <td className="ps-6 py-4 whitespace-nowrap">{participant.email}</td>
                                                            <td className="ps-6 py-4 whitespace-nowrap">{participant.phone}</td>
                                                            <td className="ps-6 py-4 whitespace-nowrap">
                                                                <div className="flex items-center gap-x-2">
                                                                    <button type="button" className="py-2 px-3 inline-flex items-center gap-x-2 text-sm font-medium rounded-lg border border-gray-200 bg-white text-gray-800 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500">
                                                                        Edit
                                                                    </button>
                                                                    <button type="button" className="py-2 px-3 inline-flex items-center gap-x-2 text-sm font-medium rounded-lg border border-gray-200 bg-white text-gray-800 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500">
                                                                        Delete
                                                                    </button>
                                                                </div>
                                                            </td>
                                                        </tr>
                                                    ))}


                                                </tbody>
                                            </table>

                                        </div>
                                    </div>
                                </div>
                            </div>

                        </div>





                    </div>
                </div>
            </div>
        </>
    );

}
