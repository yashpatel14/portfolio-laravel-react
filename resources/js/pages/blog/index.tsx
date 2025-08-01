import { PlaceholderPattern } from '@/components/ui/placeholder-pattern';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { useState } from 'react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Blog',
        href: '/blog',
    },
];

export default function Blog() {
   const {blogs} = usePage().props

    const handleEdit = (id) => {
        const updatedUsers = users.map((user) =>
            user.id === id ? { ...user, name: user.name + " ✏️" } : user
        );
        setUsers(updatedUsers);
    };

    const handleDelete = (id: number) => {
        if (confirm('Are you sure you want to delete this blog?')) {
            router.delete(route('blog.destroy', id));
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Blog" />
            <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4 overflow-x-auto">
            <div className="w-full mt-4">
            <div className="flex justify-between items-center mb-3">
                <h2 className="text-xl font-bold">Blog List</h2>
                <Link href={route('blog.create')}>
                <button

                    className="px-4 py-2 bg-blue-600 text-white text-sm rounded hover:bg-blue-700"
                >
                    + Add Blog
                </button>
                </Link>
            </div>

            <div className="overflow-x-auto bg-white shadow rounded-lg">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-100">
                        <tr>
                            <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">#</th>
                            <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Title</th>
                            <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Description</th>
                            <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Image</th>
                            <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Status</th>
                            <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                        {blogs.map((blog, index) => (
                            <tr key={blog.id} className="hover:bg-gray-50">
                                <td className="px-4 py-3 text-sm text-gray-800">{index + 1}</td>
                                <td className="px-4 py-3 text-sm text-gray-800">{blog.title}</td>
                                <td className="px-4 py-3 text-sm text-gray-800">{blog.description}</td>
                                <td className="px-4 py-3 text-sm text-gray-800"><img src={`/uploads/${blog.image}`} alt="Image" className="w-20 h-20 object-cover" /></td>
                                <td
                                    className={`px-4 py-3 text-sm font-medium ${
                                        blog.status === 0 ? "text-green-600" : "text-red-600"
                                    }`}
                                >
                                    {blog.status === 0 ? "Active" : "Inactive"}
                                </td>
                                <td className="px-4 py-3 space-x-2">
                                    <Link href={route('blog.edit', blog.id)}>
                                    <button

                                        className="px-2 py-1 text-sm text-white bg-yellow-500 rounded hover:bg-yellow-600"
                                    >
                                        Edit
                                    </button>
                                    </Link>
                                    <button
                                        onClick={() => handleDelete(blog.id)}
                                        className="px-2 py-1 text-sm text-white bg-red-600 rounded hover:bg-red-700"
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                        {blogs.length === 0 && (
                            <tr>
                                <td colSpan="5" className="px-4 py-3 text-center text-gray-500">
                                    No users found.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
            </div>
        </AppLayout>
    );
}
