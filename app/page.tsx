import RegisterForm from '@/components/RegisterForm';
import LoginForm from '@/components/LoginForm';
import ProductList from '@/components/ProductList';
import ProductUpload from '@/components/ProductUpload';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-red-100">
      <header className="bg-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center space-x-4">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/9/9b/Flag_of_Nepal.svg"
                alt="Nepal Flag"
                className="w-10 h-8"
              />
              <h1 className="text-3xl font-bold text-red-600">Bazaar</h1>
            </div>
            <p className="text-gray-600">Your one-stop shop in Nepal</p>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div className="space-y-8">
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">Join Nepal Market</h2>
              <RegisterForm />
            </div>
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">Welcome Back</h2>
              <LoginForm />
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">Sell Your Products</h2>
            <ProductUpload />
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">Available Products</h2>
          <ProductList />
        </div>
      </main>

      <footer className="bg-gray-800 text-white py-8 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p>&copy; 2026 Nepal Market. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
