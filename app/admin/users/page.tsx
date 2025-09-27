"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { AdminNavigation } from "@/components/admin-navigation"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Users,
  Search,
  Filter,
  MoreHorizontal,
  UserPlus,
  Edit,
  Trash2,
  Shield,
  Ban,
  CheckCircle,
  Clock,
  AlertTriangle,
  Eye,
  UserCheck,
  UserX,
  Crown
} from "lucide-react"

interface User {
  id: number
  name: string
  email: string
  status: "active" | "inactive" | "banned" | "pending"
  role: "user" | "premium" | "admin" | "moderator"
  joinDate: string
  lastActive: string
  adventures: number
  avatar?: string
  phone?: string
  city?: string
  country?: string
}

// Initial mock user data
const initialUsers: User[] = [
  {
    id: 1,
    name: "Captain Adventurer",
    email: "captain@example.com",
    status: "active",
    role: "user",
    joinDate: "2024-01-15",
    lastActive: "2 hours ago",
    adventures: 47,
    avatar: "/placeholder.svg?key=user1",
    phone: "+91 98765 43210",
    city: "Mumbai",
    country: "India"
  },
  {
    id: 2,
    name: "Navigator Explorer",
    email: "navigator@example.com",
    status: "active",
    role: "premium",
    joinDate: "2024-02-20",
    lastActive: "1 day ago",
    adventures: 23,
    avatar: "/placeholder.svg?key=user2",
    phone: "+91 98765 43211",
    city: "Delhi",
    country: "India"
  },
  {
    id: 3,
    name: "Chef Foodie",
    email: "chef@example.com",
    status: "inactive",
    role: "user",
    joinDate: "2024-03-10",
    lastActive: "1 week ago",
    adventures: 12,
    avatar: "/placeholder.svg?key=user3",
    phone: "+91 98765 43212",
    city: "Bangalore",
    country: "India"
  },
  {
    id: 4,
    name: "Admin User",
    email: "admin@citypulse.com",
    status: "active",
    role: "admin",
    joinDate: "2024-01-01",
    lastActive: "Online",
    adventures: 156,
    avatar: "/placeholder.svg?key=admin",
    phone: "+91 98765 43213",
    city: "Mumbai",
    country: "India"
  },
  {
    id: 5,
    name: "Treasure Hunter",
    email: "treasure@example.com",
    status: "pending",
    role: "user",
    joinDate: "2024-12-20",
    lastActive: "Just now",
    adventures: 2,
    phone: "+91 98765 43214",
    city: "Chennai",
    country: "India"
  },
  {
    id: 6,
    name: "Pirate King",
    email: "pirate@example.com",
    status: "banned",
    role: "user",
    joinDate: "2024-11-10",
    lastActive: "3 days ago",
    adventures: 89,
    phone: "+91 98765 43215",
    city: "Kolkata",
    country: "India"
  }
]

export default function AdminUsersPage() {
  const [users, setUsers] = useState<User[]>(initialUsers)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedUsers, setSelectedUsers] = useState<number[]>([])
  const [selectedStatus, setSelectedStatus] = useState<string>("all")
  const [selectedRole, setSelectedRole] = useState<string>("all")
  const [isAddingUser, setIsAddingUser] = useState(false)
  const [isEditingUser, setIsEditingUser] = useState(false)
  const [editingUser, setEditingUser] = useState<User | null>(null)
  const [isViewingUser, setIsViewingUser] = useState(false)
  const [viewingUser, setViewingUser] = useState<User | null>(null)
  const [loadingUserId, setLoadingUserId] = useState<number | null>(null)
  const [actionFeedback, setActionFeedback] = useState<string>("")
  const [newUser, setNewUser] = useState<Partial<User>>({
    status: "active",
    role: "user",
    adventures: 0,
    country: "India"
  })

  const filteredUsers = users.filter((user: User) => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = selectedStatus === "all" || user.status === selectedStatus
    const matchesRole = selectedRole === "all" || user.role === selectedRole
    
    return matchesSearch && matchesStatus && matchesRole
  })

  // CRUD Operations
  const handleAddUser = () => {
    if (newUser.name && newUser.email) {
      const user: User = {
        id: Math.max(...users.map(u => u.id)) + 1,
        name: newUser.name,
        email: newUser.email,
        status: newUser.status as User['status'],
        role: newUser.role as User['role'],
        joinDate: new Date().toISOString().split('T')[0],
        lastActive: "Just now",
        adventures: newUser.adventures || 0,
        avatar: newUser.avatar,
        phone: newUser.phone,
        city: newUser.city,
        country: newUser.country || "India"
      }
      setUsers([...users, user])
      setNewUser({
        status: "active",
        role: "user",
        adventures: 0,
        country: "India"
      })
      setIsAddingUser(false)
    }
  }

  const handleEditUser = (user: User) => {
    setEditingUser(user)
    setIsEditingUser(true)
  }

  const handleUpdateUser = () => {
    if (editingUser) {
      setUsers(users.map(user => 
        user.id === editingUser.id ? editingUser : user
      ))
      setIsEditingUser(false)
      setEditingUser(null)
    }
  }

  const handleDeleteUser = async (userId: number) => {
    setLoadingUserId(userId)
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      setUsers(users.filter(user => user.id !== userId))
      setActionFeedback("User deleted successfully")
      setTimeout(() => setActionFeedback(""), 3000)
    } catch (error) {
      setActionFeedback("Failed to delete user")
      setTimeout(() => setActionFeedback(""), 3000)
    } finally {
      setLoadingUserId(null)
    }
  }

  const handleStatusChange = async (userId: number, newStatus: User['status']) => {
    setLoadingUserId(userId)
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500))
      setUsers(users.map(user => 
        user.id === userId ? { ...user, status: newStatus, lastActive: "Just now" } : user
      ))
      setActionFeedback(`User ${newStatus === 'banned' ? 'banned' : 'status changed'} successfully`)
      setTimeout(() => setActionFeedback(""), 3000)
    } catch (error) {
      setActionFeedback("Failed to update user status")
      setTimeout(() => setActionFeedback(""), 3000)
    } finally {
      setLoadingUserId(null)
    }
  }

  const handleRoleChange = async (userId: number, newRole: User['role']) => {
    setLoadingUserId(userId)
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500))
      setUsers(users.map(user => 
        user.id === userId ? { ...user, role: newRole } : user
      ))
      setActionFeedback(`User role changed to ${newRole} successfully`)
      setTimeout(() => setActionFeedback(""), 3000)
    } catch (error) {
      setActionFeedback("Failed to update user role")
      setTimeout(() => setActionFeedback(""), 3000)
    } finally {
      setLoadingUserId(null)
    }
  }

  const handleViewUser = (user: User) => {
    setViewingUser(user)
    setIsViewingUser(true)
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "active":
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case "inactive":
        return <Clock className="h-4 w-4 text-yellow-500" />
      case "banned":
        return <AlertTriangle className="h-4 w-4 text-red-500" />
      default:
        return <Clock className="h-4 w-4 text-gray-500" />
    }
  }

  const getRoleBadge = (role: string) => {
    switch (role) {
      case "admin":
        return <Badge className="bg-red-500/20 text-red-700 border-red-500/30">Admin</Badge>
      case "premium":
        return <Badge className="bg-yellow-500/20 text-yellow-700 border-yellow-500/30">Premium</Badge>
      default:
        return <Badge variant="secondary">User</Badge>
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-accent/5">
      <AdminNavigation />

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-2 flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
              <Users className="w-4 h-4 text-white" />
            </div>
            User Management
          </h1>
          <p className="text-sm sm:text-lg text-muted-foreground">Manage CityPulse crew members</p>
          
          {/* Action Feedback */}
          {actionFeedback && (
            <div className="mt-4 p-3 bg-green-100 border border-green-300 text-green-700 rounded-lg flex items-center gap-2">
              <CheckCircle className="h-4 w-4" />
              {actionFeedback}
            </div>
          )}
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Card className="border-2 border-accent/20">
            <CardHeader className="pb-2">
              <CardTitle className="text-xs sm:text-sm font-medium">Total Users</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-xl sm:text-2xl font-bold text-accent">{users.length}</div>
              <p className="text-xs text-muted-foreground">Total registered</p>
            </CardContent>
          </Card>

          <Card className="border-2 border-green-500/20">
            <CardHeader className="pb-2">
              <CardTitle className="text-xs sm:text-sm font-medium">Active Users</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-xl sm:text-2xl font-bold text-green-500">{users.filter(u => u.status === 'active').length}</div>
              <p className="text-xs text-muted-foreground">{Math.round((users.filter(u => u.status === 'active').length / users.length) * 100)}% active</p>
            </CardContent>
          </Card>

          <Card className="border-2 border-yellow-500/20">
            <CardHeader className="pb-2">
              <CardTitle className="text-xs sm:text-sm font-medium">Premium Users</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-xl sm:text-2xl font-bold text-yellow-500">{users.filter(u => u.role === 'premium' || u.role === 'admin').length}</div>
              <p className="text-xs text-muted-foreground">{Math.round((users.filter(u => u.role === 'premium' || u.role === 'admin').length / users.length) * 100)}% premium+</p>
            </CardContent>
          </Card>

          <Card className="border-2 border-red-500/20">
            <CardHeader className="pb-2">
              <CardTitle className="text-xs sm:text-sm font-medium">Banned Users</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-xl sm:text-2xl font-bold text-red-500">{users.filter(u => u.status === 'banned').length}</div>
              <p className="text-xs text-muted-foreground">{((users.filter(u => u.status === 'banned').length / users.length) * 100).toFixed(1)}% banned</p>
            </CardContent>
          </Card>
        </div>

        {/* User Management Table */}
        <Card className="border-2 border-border/50">
          <CardHeader>
            <div className="flex flex-col md:flex-row md:items-center justify-between space-y-4 md:space-y-0">
              <div>
                <CardTitle className="flex items-center space-x-2">
                  <Users className="h-5 w-5" />
                  <span>Users</span>
                </CardTitle>
                <CardDescription>Manage user accounts and permissions</CardDescription>
              </div>
              <div className="flex items-center space-x-2">
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search users..."
                    className="pl-10 w-64"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <Button variant="outline" size="icon">
                  <Filter className="h-4 w-4" />
                </Button>
                <Dialog open={isAddingUser} onOpenChange={setIsAddingUser}>
                  <DialogTrigger asChild>
                    <Button className="treasure-glow">
                      <UserPlus className="mr-2 h-4 w-4" />
                      Add User
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                      <DialogTitle>Add New User</DialogTitle>
                      <DialogDescription>
                        Create a new user account for CityPulse platform.
                      </DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                      <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="name" className="text-right">
                          Name
                        </Label>
                        <Input
                          id="name"
                          value={newUser.name || ""}
                          onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
                          className="col-span-3"
                          placeholder="User full name"
                        />
                      </div>
                      <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="email" className="text-right">
                          Email
                        </Label>
                        <Input
                          id="email"
                          type="email"
                          value={newUser.email || ""}
                          onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
                          className="col-span-3"
                          placeholder="user@example.com"
                        />
                      </div>
                      <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="phone" className="text-right">
                          Phone
                        </Label>
                        <Input
                          id="phone"
                          value={newUser.phone || ""}
                          onChange={(e) => setNewUser({ ...newUser, phone: e.target.value })}
                          className="col-span-3"
                          placeholder="+91 98765 43210"
                        />
                      </div>
                      <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="city" className="text-right">
                          City
                        </Label>
                        <Input
                          id="city"
                          value={newUser.city || ""}
                          onChange={(e) => setNewUser({ ...newUser, city: e.target.value })}
                          className="col-span-3"
                          placeholder="Mumbai"
                        />
                      </div>
                      <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="role" className="text-right">
                          Role
                        </Label>
                        <Select
                          value={newUser.role || "user"}
                          onValueChange={(value) => setNewUser({ ...newUser, role: value as User['role'] })}
                        >
                          <SelectTrigger className="col-span-3">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="user">User</SelectItem>
                            <SelectItem value="premium">Premium</SelectItem>
                            <SelectItem value="moderator">Moderator</SelectItem>
                            <SelectItem value="admin">Admin</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="status" className="text-right">
                          Status
                        </Label>
                        <Select
                          value={newUser.status || "active"}
                          onValueChange={(value) => setNewUser({ ...newUser, status: value as User['status'] })}
                        >
                          <SelectTrigger className="col-span-3">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="active">Active</SelectItem>
                            <SelectItem value="inactive">Inactive</SelectItem>
                            <SelectItem value="pending">Pending</SelectItem>
                            <SelectItem value="banned">Banned</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <DialogFooter>
                      <Button type="submit" onClick={handleAddUser}>
                        Create User
                      </Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>User</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Adventures</TableHead>
                  <TableHead>Last Active</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredUsers.map((user) => (
                  <TableRow key={user.id}>
                    <TableCell>
                      <div className="flex items-center space-x-3">
                        <Avatar className="h-10 w-10">
                          <AvatarImage src={user.avatar || "/placeholder.svg"} alt={user.name} />
                          <AvatarFallback>
                            {user.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="font-medium">{user.name}</div>
                          <div className="text-sm text-muted-foreground">{user.email}</div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-2">
                        {getStatusIcon(user.status)}
                        <span className="capitalize text-sm">{user.status}</span>
                      </div>
                    </TableCell>
                    <TableCell>{getRoleBadge(user.role)}</TableCell>
                    <TableCell>
                      <div className="font-medium">{user.adventures}</div>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm text-muted-foreground">{user.lastActive}</div>
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button 
                            variant="ghost" 
                            className="h-8 w-8 p-0"
                            disabled={loadingUserId === user.id}
                          >
                            {loadingUserId === user.id ? (
                              <div className="h-4 w-4 animate-spin rounded-full border-2 border-primary border-t-transparent" />
                            ) : (
                              <MoreHorizontal className="h-4 w-4" />
                            )}
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-48">
                          <DropdownMenuLabel className="font-semibold">
                            Actions for {user.name.split(' ')[0]}
                          </DropdownMenuLabel>
                          <DropdownMenuSeparator />
                          
                          <DropdownMenuItem 
                            onClick={() => handleViewUser(user)}
                            className="cursor-pointer"
                          >
                            <Eye className="mr-2 h-4 w-4 text-blue-500" />
                            View Details
                          </DropdownMenuItem>
                          
                          <DropdownMenuItem 
                            onClick={() => handleEditUser(user)}
                            className="cursor-pointer"
                          >
                            <Edit className="mr-2 h-4 w-4 text-green-500" />
                            Edit User
                          </DropdownMenuItem>
                          
                          <DropdownMenuItem 
                            onClick={() => {
                              const roleMap = {
                                user: 'premium',
                                premium: 'moderator', 
                                moderator: 'admin',
                                admin: 'user'
                              }
                              const newRole = roleMap[user.role] as User['role']
                              handleRoleChange(user.id, newRole)
                            }}
                            className="cursor-pointer"
                            disabled={loadingUserId === user.id}
                          >
                            <Shield className="mr-2 h-4 w-4 text-purple-500" />
                            Promote to {user.role === 'user' ? 'Premium' : user.role === 'premium' ? 'Moderator' : user.role === 'moderator' ? 'Admin' : 'User'}
                          </DropdownMenuItem>
                          
                          <DropdownMenuSeparator />
                          
                          <DropdownMenuItem 
                            className={user.status === 'banned' ? "text-green-600 cursor-pointer" : "text-yellow-600 cursor-pointer"}
                            onClick={() => handleStatusChange(user.id, user.status === 'banned' ? 'active' : 'banned')}
                            disabled={loadingUserId === user.id}
                          >
                            {user.status === 'banned' ? (
                              <>
                                <UserCheck className="mr-2 h-4 w-4" />
                                Unban User
                              </>
                            ) : (
                              <>
                                <Ban className="mr-2 h-4 w-4" />
                                Ban User
                              </>
                            )}
                          </DropdownMenuItem>
                          
                          <DropdownMenuItem 
                            className="text-red-600 cursor-pointer focus:text-red-600 focus:bg-red-50"
                            onClick={() => {
                              const confirmed = window.confirm(
                                `⚠️ DELETE USER CONFIRMATION\n\n` +
                                `Are you sure you want to permanently delete "${user.name}"?\n\n` +
                                `This will:\n` +
                                `• Remove their account completely\n` +
                                `• Delete all their data and adventures (${user.adventures} adventures)\n` +
                                `• Cannot be undone\n\n` +
                                `Type "DELETE" in the next prompt to confirm.`
                              )
                              
                              if (confirmed) {
                                const doubleConfirm = window.prompt(
                                  `Final confirmation: Type "DELETE" to permanently remove ${user.name}'s account:`
                                )
                                
                                if (doubleConfirm === "DELETE") {
                                  handleDeleteUser(user.id)
                                } else {
                                  alert("Deletion cancelled - confirmation text didn't match.")
                                }
                              }
                            }}
                            disabled={loadingUserId === user.id}
                          >
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete User
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Edit User Dialog */}
        <Dialog open={isEditingUser} onOpenChange={setIsEditingUser}>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Edit User</DialogTitle>
              <DialogDescription>
                Update user information and settings.
              </DialogDescription>
            </DialogHeader>
            {editingUser && (
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="edit-name" className="text-right">
                    Name
                  </Label>
                  <Input
                    id="edit-name"
                    value={editingUser.name}
                    onChange={(e) => setEditingUser({ ...editingUser, name: e.target.value })}
                    className="col-span-3"
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="edit-email" className="text-right">
                    Email
                  </Label>
                  <Input
                    id="edit-email"
                    type="email"
                    value={editingUser.email}
                    onChange={(e) => setEditingUser({ ...editingUser, email: e.target.value })}
                    className="col-span-3"
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="edit-phone" className="text-right">
                    Phone
                  </Label>
                  <Input
                    id="edit-phone"
                    value={editingUser.phone || ""}
                    onChange={(e) => setEditingUser({ ...editingUser, phone: e.target.value })}
                    className="col-span-3"
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="edit-city" className="text-right">
                    City
                  </Label>
                  <Input
                    id="edit-city"
                    value={editingUser.city || ""}
                    onChange={(e) => setEditingUser({ ...editingUser, city: e.target.value })}
                    className="col-span-3"
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="edit-role" className="text-right">
                    Role
                  </Label>
                  <Select
                    value={editingUser.role}
                    onValueChange={(value) => setEditingUser({ ...editingUser, role: value as User['role'] })}
                  >
                    <SelectTrigger className="col-span-3">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="user">User</SelectItem>
                      <SelectItem value="premium">Premium</SelectItem>
                      <SelectItem value="moderator">Moderator</SelectItem>
                      <SelectItem value="admin">Admin</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="edit-status" className="text-right">
                    Status
                  </Label>
                  <Select
                    value={editingUser.status}
                    onValueChange={(value) => setEditingUser({ ...editingUser, status: value as User['status'] })}
                  >
                    <SelectTrigger className="col-span-3">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="inactive">Inactive</SelectItem>
                      <SelectItem value="pending">Pending</SelectItem>
                      <SelectItem value="banned">Banned</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="edit-adventures" className="text-right">
                    Adventures
                  </Label>
                  <Input
                    id="edit-adventures"
                    type="number"
                    value={editingUser.adventures}
                    onChange={(e) => setEditingUser({ ...editingUser, adventures: parseInt(e.target.value) || 0 })}
                    className="col-span-3"
                  />
                </div>
              </div>
            )}
            <DialogFooter>
              <Button type="submit" onClick={handleUpdateUser}>
                Update User
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* View User Dialog */}
        <Dialog open={isViewingUser} onOpenChange={setIsViewingUser}>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>User Details</DialogTitle>
              <DialogDescription>
                Complete information about the user account.
              </DialogDescription>
            </DialogHeader>
            {viewingUser && (
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <Avatar className="h-16 w-16">
                    <AvatarImage src={viewingUser.avatar || "/placeholder.svg"} alt={viewingUser.name} />
                    <AvatarFallback className="text-lg">
                      {viewingUser.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-semibold text-lg">{viewingUser.name}</h3>
                    <p className="text-sm text-muted-foreground">{viewingUser.email}</p>
                    <div className="flex items-center space-x-2 mt-1">
                      {getStatusIcon(viewingUser.status)}
                      <span className="text-sm capitalize">{viewingUser.status}</span>
                      {getRoleBadge(viewingUser.role)}
                    </div>
                  </div>
                </div>
                
                <Separator />
                
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <Label className="text-muted-foreground">Phone</Label>
                    <p>{viewingUser.phone || "Not provided"}</p>
                  </div>
                  <div>
                    <Label className="text-muted-foreground">City</Label>
                    <p>{viewingUser.city || "Not provided"}</p>
                  </div>
                  <div>
                    <Label className="text-muted-foreground">Country</Label>
                    <p>{viewingUser.country || "Not provided"}</p>
                  </div>
                  <div>
                    <Label className="text-muted-foreground">Adventures</Label>
                    <p className="font-semibold text-accent">{viewingUser.adventures}</p>
                  </div>
                  <div>
                    <Label className="text-muted-foreground">Join Date</Label>
                    <p>{new Date(viewingUser.joinDate).toLocaleDateString()}</p>
                  </div>
                  <div>
                    <Label className="text-muted-foreground">Last Active</Label>
                    <p>{viewingUser.lastActive}</p>
                  </div>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </main>
    </div>
  )
}
