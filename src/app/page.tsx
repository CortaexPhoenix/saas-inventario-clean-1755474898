import { Package, Users, TrendingUp } from 'lucide-react'

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-900 text-white">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4 text-emerald-400">
            SaaS Gestion de Inventario
          </h1>
          <p className="text-xl text-slate-300">
            Generado por CORTAEX Voice System
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <div className="bg-slate-800 p-6 rounded-lg">
            <Package className="w-12 h-12 text-emerald-400 mb-4" />
            <h3 className="text-xl font-semibold mb-2">Product</h3>
            <p className="text-slate-300">Gestiona tu inventario de productos</p>
          </div>
          
          <div className="bg-slate-800 p-6 rounded-lg">
            <Users className="w-12 h-12 text-emerald-400 mb-4" />
            <h3 className="text-xl font-semibold mb-2">Category</h3>
            <p className="text-slate-300">Organiza por categorias</p>
          </div>
          
          <div className="bg-slate-800 p-6 rounded-lg">
            <TrendingUp className="w-12 h-12 text-emerald-400 mb-4" />
            <h3 className="text-xl font-semibold mb-2">Supplier</h3>
            <p className="text-slate-300">Control de proveedores</p>
          </div>
        </div>
        
        <div className="text-center">
          <p className="text-slate-400">
            Creado con CORTAEX Trinity - Voice to Production Pipeline
          </p>
        </div>
      </div>
    </div>
  )
}
