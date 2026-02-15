"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { clientsApi, projectsApi } from "@/lib/api"
import { toast } from "sonner"
import { 
  Users, 
  Briefcase, 
  Plus, 
  LogOut,
  ExternalLink,
  User,
  Home
} from "lucide-react"

interface Client {
  id: string
  name: string
  email: string
  status: string
}

interface Project {
  id: string
  name: string
  status: string
  vercelUrl?: string
}

export default function DashboardPage() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [clients, setClients] = useState<Client[]>([])
  const [projects, setProjects] = useState<Project[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Vérifier l'authentification
    const token = localStorage.getItem('token')
    const userData = localStorage.getItem('user')
    
    if (!token || !userData) {
      router.push('/')
      return
    }

    setUser(JSON.parse(userData))
    loadData()
  }, [router])

  const loadData = async () => {
    try {
      const [clientsRes, projectsRes] = await Promise.all([
        clientsApi.getAll(),
        projectsApi.getAll()
      ])
      
      setClients(clientsRes.data)
      setProjects(projectsRes.data)
    } catch (error) {
      toast.error("Erreur lors du chargement des données")
    } finally {
      setIsLoading(false)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    toast.success("Déconnexion réussie")
    router.push('/')
  }

  const handleCreateProject = async (clientId: string) => {
    try {
      const projectName = `Site ${clients.find(c => c.id === clientId)?.name}`
      
      const response = await projectsApi.create({
        name: projectName,
        template: "basic",
        status: "draft",
        clientId,
      })

      toast.success("Projet créé!")
      
      // Déployer automatiquement
      await projectsApi.deploy(response.data.id)
      toast.info("Déploiement en cours...")
      
      loadData() // Recharger les données
    } catch (error) {
      toast.error("Erreur lors de la création du projet")
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-gray-600">Chargement...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center mr-3">
                <span className="text-white font-bold">LP</span>
              </div>
              <h1 className="text-xl font-semibold text-gray-900">Limpide Dashboard</h1>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center">
                <User className="h-5 w-5 text-gray-400 mr-2" />
                <span className="text-sm text-gray-700">{user?.email}</span>
              </div>
              <button
                onClick={handleLogout}
                className="flex items-center text-sm text-gray-600 hover:text-gray-900"
              >
                <LogOut className="h-4 w-4 mr-1" />
                Déconnexion
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-3 rounded-full bg-blue-100 text-blue-600">
                <Users className="h-6 w-6" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Clients</p>
                <p className="text-2xl font-semibold text-gray-900">{clients.length}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-3 rounded-full bg-green-100 text-green-600">
                <Briefcase className="h-6 w-6" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Projets</p>
                <p className="text-2xl font-semibold text-gray-900">{projects.length}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-3 rounded-full bg-purple-100 text-purple-600">
                <Home className="h-6 w-6" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Sites déployés</p>
                <p className="text-2xl font-semibold text-gray-900">
                  {projects.filter(p => p.vercelUrl).length}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Clients */}
          <div className="bg-white rounded-lg shadow">
            <div className="px-6 py-4 border-b border-gray-200">
              <div className="flex justify-between items-center">
                <h2 className="text-lg font-medium text-gray-900">Clients</h2>
                <button
                  onClick={() => toast.info("Fonctionnalité à implémenter")}
                  className="flex items-center text-sm text-primary hover:text-primary/80"
                >
                  <Plus className="h-4 w-4 mr-1" />
                  Ajouter
                </button>
              </div>
            </div>
            
            <div className="divide-y divide-gray-200">
              {clients.length > 0 ? (
                clients.map((client) => (
                  <div key={client.id} className="px-6 py-4">
                    <div className="flex justify-between items-center">
                      <div>
                        <h3 className="text-sm font-medium text-gray-900">{client.name}</h3>
                        <p className="text-sm text-gray-500">{client.email}</p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className={`px-2 py-1 text-xs rounded-full ${
                          client.status === 'active' 
                            ? 'bg-green-100 text-green-800'
                            : 'bg-yellow-100 text-yellow-800'
                        }`}>
                          {client.status}
                        </span>
                        <button
                          onClick={() => handleCreateProject(client.id)}
                          className="text-sm text-primary hover:text-primary/80"
                        >
                          Créer projet
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="px-6 py-8 text-center">
                  <p className="text-gray-500">Aucun client pour le moment</p>
                </div>
              )}
            </div>
          </div>

          {/* Projets */}
          <div className="bg-white rounded-lg shadow">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-lg font-medium text-gray-900">Projets récents</h2>
            </div>
            
            <div className="divide-y divide-gray-200">
              {projects.length > 0 ? (
                projects.map((project) => (
                  <div key={project.id} className="px-6 py-4">
                    <div className="flex justify-between items-center">
                      <div>
                        <h3 className="text-sm font-medium text-gray-900">{project.name}</h3>
                        <div className="flex items-center mt-1">
                          <span className={`px-2 py-1 text-xs rounded-full mr-2 ${
                            project.status === 'deployed' || project.status === 'live'
                              ? 'bg-green-100 text-green-800'
                              : project.status === 'generating'
                              ? 'bg-yellow-100 text-yellow-800'
                              : 'bg-gray-100 text-gray-800'
                          }`}>
                            {project.status}
                          </span>
                        </div>
                      </div>
                      
                      {project.vercelUrl && (
                        <a
                          href={project.vercelUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center text-sm text-primary hover:text-primary/80"
                        >
                          <ExternalLink className="h-4 w-4 mr-1" />
                          Voir
                        </a>
                      )}
                    </div>
                  </div>
                ))
              ) : (
                <div className="px-6 py-8 text-center">
                  <p className="text-gray-500">Aucun projet pour le moment</p>
                  <p className="text-sm text-gray-400 mt-1">
                    Créez votre premier projet depuis un client
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Actions rapides */}
        <div className="mt-8 bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-medium text-gray-900 mb-4">Actions rapides</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button
              onClick={() => toast.info("Fonctionnalité à implémenter")}
              className="p-4 border border-gray-300 rounded-lg text-left hover:bg-gray-50 transition-colors"
            >
              <Users className="h-6 w-6 text-primary mb-2" />
              <h3 className="font-medium text-gray-900">Ajouter un client</h3>
              <p className="text-sm text-gray-500 mt-1">Créer une nouvelle fiche client</p>
            </button>
            
            <button
              onClick={() => toast.info("Fonctionnalité à implémenter")}
              className="p-4 border border-gray-300 rounded-lg text-left hover:bg-gray-50 transition-colors"
            >
              <Briefcase className="h-6 w-6 text-primary mb-2" />
              <h3 className="font-medium text-gray-900">Générer un site</h3>
              <p className="text-sm text-gray-500 mt-1">Créer un site web automatiquement</p>
            </button>
            
            <button
              onClick={() => toast.info("Fonctionnalité à implémenter")}
              className="p-4 border border-gray-300 rounded-lg text-left hover:bg-gray-50 transition-colors"
            >
              <Home className="h-6 w-6 text-primary mb-2" />
              <h3 className="font-medium text-gray-900">Voir les sites</h3>
              <p className="text-sm text-gray-500 mt-1">Liste de tous les sites déployés</p>
            </button>
          </div>
        </div>
      </main>
    </div>
  )
}