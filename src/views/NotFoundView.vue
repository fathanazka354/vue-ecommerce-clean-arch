<template>
  <div class="max-w-md mx-auto text-center py-32 space-y-8">
    <div class="text-9xl font-black text-slate-200">404</div>
    
    <div class="space-y-2">
      <h1 class="text-3xl font-black text-slate-900">Oops! Page not found.</h1>
      <p class="text-slate-500">The page you're looking for doesn't exist or has been moved.</p>
    </div>

    <div class="pt-8">
      <RouterLink to="/" 
                  class="bg-indigo-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-indigo-700 transition shadow-lg shadow-indigo-100 inline-block">
        Back to Home
      </RouterLink>
    </div>
  </div>
</template>
