<?php

namespace App\Http\Controllers;

use App\Models\Blog;
use Illuminate\Support\Facades\Auth;
use Illuminate\Http\Request;
use Inertia\Inertia;
use IntlChar;

class BlogController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return Inertia::render('blog/index', [
            'blogs' => Blog::latest()->get()
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('blog/create', []);

    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $request->validate([
            "title" => "required",
            "description" => "required",
            "image" => "required",
            "slug" => "required",
        ]);

        if ($request->hasFile('image')) {
            $imageName = time() . '_' . $request->image->getClientOriginalName();
            $request->image->move(public_path('uploads'), $imageName); // store in public/uploads
        } else {
            $imageName = null;
        }

        Blog::create([
            "title" => $request->title,
            "description" => $request->description,
            "image" => $imageName,
            "slug" => $request->slug,
            "status" => 0,
        ]);

        return redirect()->route('blog');
    }

    /**
     * Display the specified resource.
     */
    public function show(Blog $blog)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Blog $id)
    {
        // dd($id);
        return Inertia::render('blog/edit', [
            'blog' => $id
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, $blog)
    {
        // dd($request->all());
        $request->validate([
            "title" => "required",
            "description" => "required",
            "image" => "required",
            "slug" => "required",
        ]);


        $blog = Blog::find($blog);

        $imageName = $blog->image; // keep current image

    if ($request->hasFile('image')) {
        // Optional: delete old image
        $oldPath = public_path('uploads/' . $blog->image);
        if (file_exists($oldPath)) {
            unlink($oldPath);
        }

        // Save new image
        $imageName = time() . '_' . $request->image->getClientOriginalName();
        $request->image->move(public_path('uploads'), $imageName);
    }


        $blog->update([
            "title" => $request->title,
            "description" => $request->description,
            "image" => $imageName,
            "slug" => $request->slug,
        ]);



        return redirect()->route('blog');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy($id)
    {

        $blog = Blog::findOrFail($id);
    $blog->delete();

    return redirect()->route('blog')->with('success', 'Blog deleted successfully');
    }
}
