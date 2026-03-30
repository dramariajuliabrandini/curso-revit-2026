import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Home as HomeIcon, ChevronRight } from 'lucide-react';
import { sections } from '../data/mock';
import { Button } from './ui/button';

const Layout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  const currentSection = sections.find(s => `/${s.slug}` === location.pathname);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-sm">
        <div className="flex items-center justify-between px-4 py-4">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden"
            >
              {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
            <Link to="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-revit-blue to-revit-blue-dark flex items-center justify-center">
                <span className="text-white font-bold text-lg">R</span>
              </div>
              <div className="hidden md:block">
                <h1 className="text-lg font-bold text-slate-800">Revit 2026</h1>
                <p className="text-xs text-slate-600">SENAI SP</p>
              </div>
            </Link>
          </div>
          
          {currentSection && (
            <div className="hidden md:flex items-center gap-2 text-sm text-slate-600">
              <Link to="/" className="hover:text-revit-blue transition-colors">
                <HomeIcon className="w-4 h-4" />
              </Link>
              <ChevronRight className="w-4 h-4" />
              <span className="text-slate-800 font-medium">{currentSection.title}</span>
            </div>
          )}
          
          <div className="text-sm text-slate-600 hidden sm:block">
            Professor Leonardo
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside
          className={`fixed lg:sticky top-[73px] left-0 h-[calc(100vh-73px)] w-80 bg-white border-r border-slate-200 overflow-y-auto transition-transform duration-300 z-30 ${
            sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
          }`}
        >
          <div className="p-6">
            <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4">
              Módulos da Aula
            </h2>
            <nav className="space-y-2">
              {sections.map((section, index) => {
                const Icon = require('lucide-react')[section.icon];
                const isActive = location.pathname === `/${section.slug}`;
                
                return (
                  <Link
                    key={section.id}
                    to={`/${section.slug}`}
                    onClick={() => setSidebarOpen(false)}
                    className={`flex items-center gap-3 p-3 rounded-lg transition-all duration-200 ${
                      isActive
                        ? 'bg-gradient-to-r from-revit-blue to-revit-blue-dark text-white shadow-md'
                        : 'text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <div
                      className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                        isActive ? 'bg-white/20' : 'bg-slate-100'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <div className="text-xs font-semibold mb-1 opacity-80">
                        Módulo {String(index + 1).padStart(2, '0')}
                      </div>
                      <div className="font-medium text-sm">{section.title}</div>
                    </div>
                  </Link>
                );
              })}
            </nav>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-x-hidden">
          {children}
        </main>
      </div>

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-20 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
};

export default Layout;
