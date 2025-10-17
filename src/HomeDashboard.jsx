// src/HomeDashboard.jsx
import React, { useState } from "react";

export default function HomeDashboard() {
  const [activeNav, setActiveNav] = useState("Dashboard");

  const navItems = [
    { name: "Dashboard", icon: "📊" },
    { name: "Départements", icon: "🏛️" },
    { name: "Spécialités", icon: "🎓" },
    { name: "Enseignants", icon: "👨‍🏫" },
    { name: "Étudiants", icon: "👨‍🎓" },
    { name: "Salles", icon: "🏫" },
    { name: "Matières", icon: "📚" },
    { name: "Emplois du temps", icon: "🗓️" },
    { name: "Événements", icon: "🎪" },
    { name: "Rapports PDF/CSV", icon: "📄" }
  ];

  const statsCards = [
    { title: "Départements", description: "Gérez tous les départements de l'ISET", count: "12", color: "bg-gradient-to-r from-blue-500 to-blue-600" },
    { title: "Emplois du temps", description: "Supervisez les emplois du temps", count: "45", color: "bg-gradient-to-r from-green-500 to-green-600" },
    { title: "Rapports", description: "Générez les rapports institutionnels", count: "23", color: "bg-gradient-to-r from-purple-500 to-purple-600" },
    { title: "Événements", description: "Gérez conférences et événements", count: "8", color: "bg-gradient-to-r from-orange-500 to-orange-600" },
    { title: "Enseignants", description: "Gérez le corps enseignant", count: "156", color: "bg-gradient-to-r from-red-500 to-red-600" },
    { title: "Étudiants", description: "Gérez les étudiants inscrits", count: "2.4K", color: "bg-gradient-to-r from-indigo-500 to-indigo-600" }
  ];

  const recentEvents = [
    { title: "Conférence IA", date: "20 Octobre 2025", type: "conférence" },
    { title: "Fermeture exceptionnelle", date: "25 Octobre 2025", type: "fermeture" },
    { title: "Réunion des enseignants", date: "30 Octobre 2025", type: "réunion" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex">
      {/* Sidebar */}
      <aside className="w-72 bg-white shadow-xl flex flex-col">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-blue-800 rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-lg">IT</span>
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-800">ISET Tozeur TI</h2>
              <p className="text-sm text-gray-500">Administration</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-4">
          <ul className="space-y-2">
            {navItems.map((item) => (
              <li key={item.name}>
                <button
                  onClick={() => setActiveNav(item.name)}
                  className={`w-full flex items-center space-x-4 px-4 py-3 rounded-xl transition-all duration-200 ${
                    activeNav === item.name
                      ? "bg-blue-50 text-blue-600 border-r-4 border-blue-600"
                      : "text-gray-600 hover:bg-gray-50 hover:text-gray-800"
                  }`}
                >
                  <span className="text-lg">{item.icon}</span>
                  <span className="font-medium">{item.name}</span>
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="p-4 border-t border-gray-200">
          <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-xl">
            <div className="w-10 h-10 bg-gradient-to-r from-gray-600 to-gray-800 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-sm">AD</span>
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-800">Admin User</p>
              <p className="text-xs text-gray-500">Administrateur</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">
        {/* Header */}
        <header className="mb-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-800">Dashboard Administratif</h1>
              <p className="text-gray-600 mt-2">Bienvenue sur le portail d'administration de l'ISET Tozeur</p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <input
                  type="text"
                  placeholder="Rechercher..."
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-blue-700 rounded-full flex items-center justify-center text-white font-bold">
                AU
              </div>
            </div>
          </div>
        </header>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {statsCards.map((card, index) => (
            <div
              key={index}
              className={`${card.color} text-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1`}
            >
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-2xl font-bold mb-2">{card.count}</h3>
                  <h4 className="font-semibold text-lg mb-1">{card.title}</h4>
                  <p className="text-blue-100 text-sm opacity-90">{card.description}</p>
                </div>
                <div className="w-12 h-12 bg-white bg-opacity-20 rounded-xl flex items-center justify-center">
                  <span className="text-xl">📊</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Events Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-800">Événements récents</h2>
              <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                Voir tout
              </button>
            </div>
            <div className="space-y-4">
              {recentEvents.map((event, index) => (
                <div key={index} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-100 to-blue-200 rounded-xl flex items-center justify-center">
                    <span className="text-blue-600">📅</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-800">{event.title}</h3>
                    <p className="text-sm text-gray-600">{event.date}</p>
                  </div>
                  <span className="px-3 py-1 bg-blue-100 text-blue-600 rounded-full text-xs font-medium">
                    {event.type}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-6">Activité récente</h2>
            <div className="space-y-4">
              <div className="flex items-center space-x-4 p-3">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                  <span className="text-green-600">👤</span>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-800">Nouvel enseignant ajouté</p>
                  <p className="text-xs text-gray-500">Il y a 2 heures</p>
                </div>
              </div>
              <div className="flex items-center space-x-4 p-3">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="text-blue-600">📅</span>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-800">Emploi du temps mis à jour</p>
                  <p className="text-xs text-gray-500">Il y a 5 heures</p>
                </div>
              </div>
              <div className="flex items-center space-x-4 p-3">
                <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                  <span className="text-purple-600">📊</span>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-800">Rapport mensuel généré</p>
                  <p className="text-xs text-gray-500">Il y a 1 jour</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
