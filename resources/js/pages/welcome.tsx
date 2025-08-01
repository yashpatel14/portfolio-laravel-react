import { type SharedData } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';

export default function Welcome() {
    const { auth } = usePage<SharedData>().props;

    return (
        <>
            <div className="h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 to-purple-600 text-white">
            <div className="text-center">
                <h1 className="text-5xl font-bold mb-4">Welcome to My React Frontend!</h1>
                <p className="text-lg">This is customized in Laravel 12 React Starter Kit.</p>
            </div>
        </div>
        </>
    );
}
