import InputError from '@/components/input-error';
import { Input } from '@/components/ui/input';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, useForm, usePage } from '@inertiajs/react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Blog Edit',
        href: '/blog/edit',
    },
];

export default function BlogEdit() {

    const {blog} = usePage().props
    const { data, setData, post, errors } = useForm({
        title: blog.title || '',
        description: blog.description || '',
        slug: blog.slug || '',
        image: blog.image || null,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        post(route('blog.update',blog.id), {
            forceFormData: true, // important for file uploads
        });
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Blog Edit" />

            <div className="w-full mx-auto p-6 bg-white shadow-md rounded-md">
                <h2 className="text-2xl font-semibold mb-4">Edit Blog</h2>

                <form onSubmit={handleSubmit} encType="multipart/form-data">
                    <div className="mb-4">
                        <label htmlFor="title" className="block text-gray-700 font-semibold mb-2">
                            Title
                        </label>
                        <Input
                            type="text"
                            id="title"
                            name="title"
                            value={data.title}
                            onChange={(e) => setData('title', e.target.value)}
                        />
                        <InputError message={errors.title} />
                    </div>

                    <div className="mb-4">
                        <label htmlFor="description" className="block text-gray-700 font-semibold mb-2">
                            Description
                        </label>
                        <Input
                            type="text"
                            id="description"
                            name="description"
                            value={data.description}
                            onChange={(e) => setData('description', e.target.value)}
                        />
                        <InputError message={errors.description} />
                    </div>

                    <div className="mb-4">
                        <label htmlFor="slug" className="block text-gray-700 font-semibold mb-2">
                            Slug
                        </label>
                        <Input
                            type="text"
                            id="slug"
                            name="slug"
                            value={data.slug}
                            onChange={(e) => setData('slug', e.target.value)}
                        />
                        <InputError message={errors.slug} />
                    </div>

                    <div className="mb-4">
                        <label htmlFor="image" className="block text-gray-700 font-semibold mb-2">
                            Image
                        </label>
                        <Input
                            type="file"
                            id="image"
                            name="image"
                            onChange={(e) => setData('image', e.target.files?.[0] || null)}
                        />
                        <InputError message={errors.image} />
                    </div>

                    <button
                        type="submit"
                        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
                    >
                        Update
                    </button>
                </form>
            </div>
        </AppLayout>
    );
}
