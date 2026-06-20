'use client'
import React from 'react'
import { GlobalStateProvider, useGlobalState } from '../GlobalContext'
import Navbar from '../navigation/Navbar'
import Footer from '../navigation/Footer'
import FloatingActions from '../fab/FloatingActions'
import ChatWidget from '../chatbot/ChatWidget'
import AdmissionModal from '../modals/AdmissionModal'
import VisitModal from '../modals/VisitModal'

function ClientLayoutContent({ children }: { children: React.ReactNode }) {
  const { isAdmissionOpen, setIsAdmissionOpen, isVisitOpen, setIsVisitOpen } = useGlobalState();

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow pt-20">
        {children}
      </main>
      <Footer />
      
      {/* Dynamic Floating Actions FAB */}
      <FloatingActions />
      
      {/* Dynamic AI Assistant */}
      <ChatWidget />
      
      {/* Global Modal Interfaces */}
      <AdmissionModal 
        isOpen={isAdmissionOpen} 
        onClose={() => setIsAdmissionOpen(false)} 
      />
      <VisitModal 
        isOpen={isVisitOpen} 
        onClose={() => setIsVisitOpen(false)} 
      />
    </div>
  )
}

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  return (
    <GlobalStateProvider>
      <ClientLayoutContent>{children}</ClientLayoutContent>
    </GlobalStateProvider>
  )
}
