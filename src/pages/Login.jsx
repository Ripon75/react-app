import InputField from "../components/InputField";

const Login = () => {
  return (
    <div className="bg-gray-50 text-gray-900 dark:bg-dark-900 dark:text-gray-100 font-sans antialiased min-h-screen flex items-center justify-center p-4 transition-colors duration-300">
        <button id="theme-toggle" class="absolute top-4 right-4 p-2 text-gray-500 hover:text-primary-600 dark:text-gray-400 dark:hover:text-primary-400 rounded-full hover:bg-gray-200 dark:hover:bg-dark-700 transition-colors focus:outline-none">
            <i class="ph ph-moon text-2xl hidden dark:block"></i>
            <i class="ph ph-sun text-2xl block dark:hidden"></i>
        </button>

        <div class="w-full max-w-md bg-white dark:bg-dark-800 rounded-2xl shadow-xl border border-gray-100 dark:border-dark-700 p-8 sm:p-10 transform transition-all animate-slide-up">
            {/* Logo */}
            <div class="flex justify-center items-center mb-8">
                <i class="ph ph-hexagon-fill text-primary-600 text-4xl mr-2"></i>
                <span class="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary-600 to-indigo-500 tracking-tight">NexusAdmin</span>
            </div>

            <div class="text-center mb-8">
                <h1 class="text-2xl font-bold text-gray-900 dark:text-white mb-2">Welcome Back!</h1>
                <p class="text-sm text-gray-500 dark:text-gray-400">Please enter your credentials to log in.</p>
            </div>

            <form action="index.html" method="get" class="space-y-6">
                <div>
                    <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5" for="email">Email Address</label>
                    <div class="relative">
                        <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <i class="ph ph-envelope-simple text-gray-400 text-lg"></i>
                        </div>
                        <InputField
                            type="email"
                            id="email"
                            required
                            placeholder="admin@nexus.com"
                            value="admin@nexus.com"
                        />
                    </div>
                </div>

                <div>
                    <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5" for="password">Password</label>
                    <div class="relative">
                        <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <i class="ph ph-lock-key text-gray-400 text-lg"></i>
                        </div>
                        <InputField
                            type="password"
                            id="password"
                            required
                            placeholder="••••••••"
                            value="password123"
                        />
                        <button type="button" class="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 focus:outline-none" tabindex="-1">
                            <i class="ph ph-eye text-lg"></i>
                        </button>
                    </div>
                </div>

                <div class="flex items-center justify-between">
                    <div class="flex items-center">
                        <InputField
                            type="checkbox"
                            id="remember-me"
                            name="remember-me"
                            class="h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500 bg-gray-50 dark:bg-dark-900 dark:border-dark-600 cursor-pointer"
                            checked
                        />
                        <label for="remember-me" class="ml-2 block text-sm text-gray-600 dark:text-gray-400 cursor-pointer">
                            Remember me
                        </label>
                    </div>

                    <div class="text-sm">
                        <a href="#" class="font-medium text-primary-600 hover:text-primary-500 dark:text-primary-400 dark:hover:text-primary-300 transition-colors">
                            Forgot password?
                        </a>
                    </div>
                </div>

                <div>
                    <button type="submit" class="w-full flex justify-center py-2.5 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 dark:focus:ring-offset-dark-900 transition-colors">
                        Sign in to Account
                    </button>
                </div>
                
                <div class="mt-6">
                    <div class="relative">
                        <div class="absolute inset-0 flex items-center">
                            <div class="w-full border-t border-gray-200 dark:border-dark-700"></div>
                        </div>
                        <div class="relative flex justify-center text-sm">
                            <span class="px-2 bg-white dark:bg-dark-800 text-gray-500 dark:text-gray-400">
                                Or continue with
                            </span>
                        </div>
                    </div>
                </div>

                <div class="flex justify-center space-x-4 mt-6">
                    <button type="button" class="w-full inline-flex justify-center py-2.5 px-4 border border-gray-300 dark:border-dark-600 rounded-lg shadow-sm bg-white dark:bg-dark-800 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-dark-700 focus:outline-none transition-colors">
                        <i class="ph ph-google-logo text-xl text-red-500 mr-2"></i> Google
                    </button>
                    <button type="button" class="w-full inline-flex justify-center py-2.5 px-4 border border-gray-300 dark:border-dark-600 rounded-lg shadow-sm bg-white dark:bg-dark-800 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-dark-700 focus:outline-none transition-colors">
                        <i class="ph ph-github-logo text-xl mr-2"></i> GitHub
                    </button>
                </div>
            </form>

            <p class="mt-8 text-center text-sm text-gray-500 dark:text-gray-400">
                Don't have an account? 
                <a href="#" class="font-medium text-primary-600 hover:text-primary-500 dark:text-primary-400 dark:hover:text-primary-300 transition-colors">Sign up for free</a>
            </p>
        </div>

    </div>
  );
};

export default Login;