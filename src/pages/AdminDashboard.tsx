import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { collection, getDocs, updateDoc, deleteDoc, doc } from 'firebase/firestore'
import { db } from '../config/firebase'
import BaseLayout from '../layouts/BaseLayout'

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0 },
}

interface ProjectRecord {
  id: string
  userName: string
  userEmail: string
  planName: string
  paymentId: string
  amount: number
  totalAmount: number
  paymentDate: string
  status: 'active' | 'completed' | 'pending'
  phase: 1 | 2 | 3 | 4 | 5
  notes: string
}

export default function AdminDashboard() {
  const navigate = useNavigate()
  const [projects, setProjects] = useState<ProjectRecord[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [selectedProject, setSelectedProject] = useState<ProjectRecord | null>(null)
  const [showEditModal, setShowEditModal] = useState(false)
  const [editForm, setEditForm] = useState<Partial<ProjectRecord>>({})
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    // Check if admin is logged in
    const adminLogin = localStorage.getItem('adminLogin')
    if (!adminLogin) {
      navigate('/admin-login')
      return
    }

    loadProjects()
  }, [navigate])

  const loadProjects = async () => {
    try {
      setIsLoading(true)
      const snapshot = await getDocs(collection(db, 'userDetails'))
      const projectsData: ProjectRecord[] = snapshot.docs.map((doc) => ({
        id: doc.id,
        userName: doc.data().name || 'Unknown',
        userEmail: doc.data().email || 'N/A',
        planName: doc.data().planName || 'N/A',
        paymentId: doc.data().paymentId || 'N/A',
        amount: doc.data().amount || 0,
        totalAmount: doc.data().totalAmount || 0,
        paymentDate: doc.data().createdAt?.toDate()?.toLocaleDateString() || 'N/A',
        status: doc.data().status || 'active',
        phase: doc.data().phase || 1,
        notes: doc.data().notes || '',
      }))
      setProjects(projectsData)
    } catch (error) {
      console.error('Error loading projects:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleEditProject = (project: ProjectRecord) => {
    setSelectedProject(project)
    setEditForm({ ...project })
    setShowEditModal(true)
  }

  const handleSaveEdit = async () => {
    if (!selectedProject) return

    try {
      const projectRef = doc(db, 'userDetails', selectedProject.id)
      await updateDoc(projectRef, {
        ...editForm,
      })

      // Update local state
      setProjects(
        projects.map((p) => (p.id === selectedProject.id ? { ...p, ...editForm } : p))
      )

      setShowEditModal(false)
      alert('Project updated successfully!')
    } catch (error) {
      console.error('Error updating project:', error)
      alert('Error updating project')
    }
  }

  const handleDeleteProject = async (projectId: string) => {
    if (!confirm('Are you sure you want to delete this project?')) return

    try {
      await deleteDoc(doc(db, 'userDetails', projectId))
      setProjects(projects.filter((p) => p.id !== projectId))
      alert('Project deleted successfully!')
    } catch (error) {
      console.error('Error deleting project:', error)
      alert('Error deleting project')
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('adminLogin')
    navigate('/')
  }

  const filteredProjects = projects.filter(
    (p) =>
      p.userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.userEmail.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.planName.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <BaseLayout>
      <div className="min-h-screen bg-linear-to-b from-amber-50 to-white py-12 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.6 }}
            className="flex items-center justify-between mb-12"
          >
            <div>
              <h1 className="text-4xl font-bold text-[#1e3a5f] serif mb-2">Admin Dashboard</h1>
              <p className="text-slate-600">Manage all projects and payments</p>
            </div>
            <button
              onClick={handleLogout}
              className="px-6 py-3 bg-red-600 text-white font-semibold rounded-sm hover:bg-red-700 transition-colors"
            >
              Logout
            </button>
          </motion.div>

          {/* Stats Cards */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.6, delay: 0.1 }}
            className="grid md:grid-cols-4 gap-4 mb-8"
          >
            <div className="bg-white border border-[#e5e7eb] rounded-lg p-6 shadow-sm">
              <p className="text-sm text-slate-600 mb-1">Total Projects</p>
              <p className="text-3xl font-bold text-[#1e3a5f]">{projects.length}</p>
            </div>
            <div className="bg-white border border-[#e5e7eb] rounded-lg p-6 shadow-sm">
              <p className="text-sm text-slate-600 mb-1">Active Projects</p>
              <p className="text-3xl font-bold text-blue-600">
                {projects.filter((p) => p.status === 'active').length}
              </p>
            </div>
            <div className="bg-white border border-[#e5e7eb] rounded-lg p-6 shadow-sm">
              <p className="text-sm text-slate-600 mb-1">Total Revenue</p>
              <p className="text-3xl font-bold text-green-600">
                ₹{projects.reduce((sum, p) => sum + p.totalAmount, 0).toLocaleString('en-IN')}
              </p>
            </div>
            <div className="bg-white border border-[#e5e7eb] rounded-lg p-6 shadow-sm">
              <p className="text-sm text-slate-600 mb-1">Completed</p>
              <p className="text-3xl font-bold text-emerald-600">
                {projects.filter((p) => p.phase === 5).length}
              </p>
            </div>
          </motion.div>

          {/* Search & Filter */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-8"
          >
            <input
              type="text"
              placeholder="Search by name, email, or plan..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-3 border border-slate-200 rounded-sm focus:outline-none focus:ring-2 focus:ring-amber-600"
            />
          </motion.div>

          {/* Projects Table */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.6, delay: 0.3 }}
            className="bg-white border border-[#e5e7eb] rounded-lg overflow-hidden shadow-sm"
          >
            {isLoading ? (
              <div className="p-8 text-center text-slate-600">Loading projects...</div>
            ) : filteredProjects.length === 0 ? (
              <div className="p-8 text-center text-slate-600">No projects found</div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-slate-50 border-b border-slate-200">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-slate-700 uppercase">
                        Client
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-slate-700 uppercase">
                        Plan
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-slate-700 uppercase">
                        Amount
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-slate-700 uppercase">
                        Phase
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-slate-700 uppercase">
                        Status
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-slate-700 uppercase">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredProjects.map((project) => (
                      <tr
                        key={project.id}
                        className="border-b border-slate-200 hover:bg-slate-50 transition-colors"
                      >
                        <td className="px-6 py-4">
                          <div>
                            <p className="font-semibold text-slate-900">{project.userName}</p>
                            <p className="text-xs text-slate-600">{project.userEmail}</p>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-sm text-slate-700">{project.planName}</td>
                        <td className="px-6 py-4 text-sm font-semibold text-slate-900">
                          ₹{project.amount.toLocaleString('en-IN')}
                        </td>
                        <td className="px-6 py-4">
                          <span className="inline-block bg-blue-100 text-blue-800 text-xs font-semibold px-3 py-1 rounded-full">
                            Phase {project.phase}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <span
                            className={`inline-block text-xs font-semibold px-3 py-1 rounded-full ${
                              project.status === 'active'
                                ? 'bg-green-100 text-green-800'
                                : project.status === 'completed'
                                ? 'bg-emerald-100 text-emerald-800'
                                : 'bg-yellow-100 text-yellow-800'
                            }`}
                          >
                            {project.status.charAt(0).toUpperCase() + project.status.slice(1)}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm">
                          <button
                            onClick={() => handleEditProject(project)}
                            className="px-3 py-1 bg-blue-600 text-white text-xs font-semibold rounded hover:bg-blue-700 transition-colors mr-2"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => handleDeleteProject(project.id)}
                            className="px-3 py-1 bg-red-600 text-white text-xs font-semibold rounded hover:bg-red-700 transition-colors"
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </motion.div>
        </div>

        {/* Edit Modal */}
        {showEditModal && selectedProject && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-lg max-w-2xl w-full p-8 max-h-96 overflow-y-auto"
            >
              <h2 className="text-2xl font-bold text-[#1e3a5f] mb-6">Edit Project</h2>

              <div className="grid grid-cols-2 gap-4 mb-6">
                {/* Client Name */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Client Name
                  </label>
                  <input
                    type="text"
                    value={editForm.userName || ''}
                    onChange={(e) => setEditForm({ ...editForm, userName: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-sm focus:outline-none focus:ring-2 focus:ring-amber-600"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Email</label>
                  <input
                    type="email"
                    value={editForm.userEmail || ''}
                    onChange={(e) => setEditForm({ ...editForm, userEmail: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-sm focus:outline-none focus:ring-2 focus:ring-amber-600"
                  />
                </div>

                {/* Amount */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Amount</label>
                  <input
                    type="number"
                    value={editForm.amount || 0}
                    onChange={(e) =>
                      setEditForm({ ...editForm, amount: parseInt(e.target.value) })
                    }
                    className="w-full px-3 py-2 border border-slate-200 rounded-sm focus:outline-none focus:ring-2 focus:ring-amber-600"
                  />
                </div>

                {/* Phase */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Phase</label>
                  <select
                    value={editForm.phase || 1}
                    onChange={(e) =>
                      setEditForm({ ...editForm, phase: parseInt(e.target.value) as 1 | 2 | 3 | 4 | 5 })
                    }
                    className="w-full px-3 py-2 border border-slate-200 rounded-sm focus:outline-none focus:ring-2 focus:ring-amber-600"
                  >
                    <option value={1}>Phase 1: Initiation</option>
                    <option value={2}>Phase 2: Information</option>
                    <option value={3}>Phase 3: Development</option>
                    <option value={4}>Phase 4: Review</option>
                    <option value={5}>Phase 5: Deployment</option>
                  </select>
                </div>

                {/* Status */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Status</label>
                  <select
                    value={editForm.status || 'active'}
                    onChange={(e) =>
                      setEditForm({
                        ...editForm,
                        status: e.target.value as 'active' | 'completed' | 'pending',
                      })
                    }
                    className="w-full px-3 py-2 border border-slate-200 rounded-sm focus:outline-none focus:ring-2 focus:ring-amber-600"
                  >
                    <option value="pending">Pending</option>
                    <option value="active">Active</option>
                    <option value="completed">Completed</option>
                  </select>
                </div>

                {/* Total Amount */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Total Amount
                  </label>
                  <input
                    type="number"
                    value={editForm.totalAmount || 0}
                    onChange={(e) =>
                      setEditForm({ ...editForm, totalAmount: parseInt(e.target.value) })
                    }
                    className="w-full px-3 py-2 border border-slate-200 rounded-sm focus:outline-none focus:ring-2 focus:ring-amber-600"
                  />
                </div>
              </div>

              {/* Notes */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-slate-700 mb-2">Notes</label>
                <textarea
                  value={editForm.notes || ''}
                  onChange={(e) => setEditForm({ ...editForm, notes: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-200 rounded-sm focus:outline-none focus:ring-2 focus:ring-amber-600 h-20"
                  placeholder="Add any notes about this project..."
                />
              </div>

              {/* Actions */}
              <div className="flex gap-4">
                <button
                  onClick={handleSaveEdit}
                  className="flex-1 px-4 py-2 bg-amber-600 text-white font-semibold rounded-sm hover:bg-amber-700 transition-colors"
                >
                  Save Changes
                </button>
                <button
                  onClick={() => setShowEditModal(false)}
                  className="flex-1 px-4 py-2 bg-slate-200 text-slate-800 font-semibold rounded-sm hover:bg-slate-300 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </BaseLayout>
  )
}
