import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '@/context/AuthContext';
import type { DeliveryTask } from '@/types';
import { mockDeliveryTasks } from '@/data/mockData';
import {
  Truck,
  MapPin,
  Clock,
  CheckCircle2,
  Navigation,
  Package,
  Utensils,
  Heart,
  Star,
  TrendingUp,
  Calendar,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { LiveMap } from '@/components/ui/custom/LiveMap';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

export const VolunteerTaskBoard: React.FC = () => {
  const { user } = useAuth();
  const [tasks, setTasks] = useState<DeliveryTask[]>(mockDeliveryTasks);
  const [selectedTask, setSelectedTask] = useState<DeliveryTask | null>(null);
  const [showTaskDetails, setShowTaskDetails] = useState(false);
  const [activeTab, setActiveTab] = useState<'available' | 'mytasks' | 'completed'>('available');

  const availableTasks = tasks.filter(t => t.status === 'ready');
  const myTasks = tasks.filter(t => t.volunteerId === user?.id && t.status !== 'delivered');
  const completedTasks = tasks.filter(t => t.volunteerId === user?.id && t.status === 'delivered');

  const handleAcceptTask = (task: DeliveryTask) => {
    setTasks(prev => prev.map(t => 
      t.id === task.id 
        ? { ...t, volunteerId: user?.id, volunteerName: user?.name, status: 'picked_up' as const, pickedUpAt: new Date() }
        : t
    ));
    setShowTaskDetails(false);
  };

  const handleMarkInTransit = (taskId: string) => {
    setTasks(prev => prev.map(t => 
      t.id === taskId 
        ? { ...t, status: 'in_transit' as const }
        : t
    ));
  };

  const handleMarkDelivered = (taskId: string) => {
    setTasks(prev => prev.map(t => 
      t.id === taskId 
        ? { ...t, status: 'delivered' as const, deliveredAt: new Date() }
        : t
    ));
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'ready':
        return <Badge className="bg-emerald-100 text-emerald-700">Ready for pickup</Badge>;
      case 'picked_up':
        return <Badge className="bg-amber-100 text-amber-700">Picked up</Badge>;
      case 'in_transit':
        return <Badge className="bg-blue-100 text-blue-700">In transit</Badge>;
      case 'delivered':
        return <Badge className="bg-gray-100 text-gray-700">Delivered</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const getCurrentTasks = () => {
    switch (activeTab) {
      case 'available':
        return availableTasks;
      case 'mytasks':
        return myTasks;
      case 'completed':
        return completedTasks;
      default:
        return availableTasks;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Task Board</h1>
              <p className="text-gray-600 mt-1">Pick up and deliver food donations</p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setActiveTab('available')}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  activeTab === 'available'
                    ? 'bg-emerald-500 text-white'
                    : 'bg-white text-gray-600 hover:bg-gray-100'
                }`}
              >
                Available ({availableTasks.length})
              </button>
              <button
                onClick={() => setActiveTab('mytasks')}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  activeTab === 'mytasks'
                    ? 'bg-emerald-500 text-white'
                    : 'bg-white text-gray-600 hover:bg-gray-100'
                }`}
              >
                My Tasks ({myTasks.length})
              </button>
              <button
                onClick={() => setActiveTab('completed')}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  activeTab === 'completed'
                    ? 'bg-emerald-500 text-white'
                    : 'bg-white text-gray-600 hover:bg-gray-100'
                }`}
              >
                Completed
              </button>
            </div>
          </div>
        </motion.div>

        {/* Stats Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
        >
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center">
                <Package className="w-5 h-5 text-emerald-600" />
              </div>
            </div>
            <p className="text-3xl font-bold text-gray-900">{completedTasks.length}</p>
            <p className="text-sm text-gray-500">Deliveries completed</p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center">
                <Clock className="w-5 h-5 text-amber-600" />
              </div>
            </div>
            <p className="text-3xl font-bold text-gray-900">{myTasks.length}</p>
            <p className="text-sm text-gray-500">Active deliveries</p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                <Navigation className="w-5 h-5 text-blue-600" />
              </div>
            </div>
            <p className="text-3xl font-bold text-gray-900">48.5</p>
            <p className="text-sm text-gray-500">Miles driven</p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 bg-lime-100 rounded-xl flex items-center justify-center">
                <Heart className="w-5 h-5 text-lime-600" />
              </div>
            </div>
            <p className="text-3xl font-bold text-gray-900">
              {completedTasks.reduce((sum, t) => sum + t.donation.quantity, 0)}
            </p>
            <p className="text-sm text-gray-500">Meals delivered</p>
          </div>
        </motion.div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Task List */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-2"
          >
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
              <div className={`h-14 flex items-center justify-between px-6 ${
                activeTab === 'available' ? 'bg-emerald-500' : 
                activeTab === 'mytasks' ? 'bg-amber-500' : 'bg-gray-500'
              }`}>
                <h2 className="font-semibold text-white flex items-center gap-2">
                  <Truck className="w-5 h-5" />
                  {activeTab === 'available' ? 'Available Tasks' : 
                   activeTab === 'mytasks' ? 'My Active Tasks' : 'Completed Deliveries'}
                </h2>
                <span className="text-white/80 text-sm">{getCurrentTasks().length} tasks</span>
              </div>

              <div className="divide-y divide-gray-100">
                {getCurrentTasks().length === 0 ? (
                  <div className="p-12 text-center">
                    <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Truck className="w-8 h-8 text-gray-400" />
                    </div>
                    <p className="text-gray-500">
                      {activeTab === 'available' ? 'No tasks available right now' :
                       activeTab === 'mytasks' ? 'You have no active tasks' :
                       'No completed deliveries yet'}
                    </p>
                    {activeTab === 'mytasks' && (
                      <Button
                        onClick={() => setActiveTab('available')}
                        className="mt-4 bg-emerald-500 hover:bg-emerald-600 text-white rounded-full"
                      >
                        Find Tasks
                      </Button>
                    )}
                  </div>
                ) : (
                  getCurrentTasks().map((task, index) => (
                    <motion.div
                      key={task.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="p-6 hover:bg-gray-50 transition-colors"
                    >
                      <div className="flex items-start gap-4">
                        {/* Donation Image */}
                        <div className="w-16 h-16 bg-gray-100 rounded-xl flex items-center justify-center overflow-hidden flex-shrink-0">
                          {task.donation.imageUrl ? (
                            <img
                              src={task.donation.imageUrl}
                              alt={task.donation.foodName}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <Utensils className="w-6 h-6 text-gray-400" />
                          )}
                        </div>

                        <div className="flex-1">
                          <div className="flex items-start justify-between gap-4">
                            <div>
                              <h3 className="font-semibold text-gray-900">{task.donation.foodName}</h3>
                              <p className="text-sm text-gray-500">{task.donation.quantity} {task.donation.quantityUnit}</p>
                            </div>
                            {getStatusBadge(task.status)}
                          </div>

                          {/* Route Info */}
                          <div className="mt-3 space-y-2">
                            <div className="flex items-center gap-2 text-sm">
                              <div className="w-6 h-6 bg-emerald-100 rounded-full flex items-center justify-center">
                                <MapPin className="w-3 h-3 text-emerald-600" />
                              </div>
                              <span className="text-gray-600">{task.pickupLocation}</span>
                              <span className="text-gray-400">•</span>
                              <span className="text-gray-500 text-xs">{task.pickupAddress}</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm">
                              <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center">
                                <Heart className="w-3 h-3 text-blue-600" />
                              </div>
                              <span className="text-gray-600">{task.deliveryLocation}</span>
                              <span className="text-gray-400">•</span>
                              <span className="text-gray-500 text-xs">{task.deliveryAddress}</span>
                            </div>
                          </div>

                          {/* Task Actions */}
                          <div className="flex flex-wrap items-center gap-3 mt-4">
                            <span className="flex items-center gap-1 text-sm text-gray-500">
                              <Navigation className="w-4 h-4" />
                              {task.estimatedDistance}
                            </span>
                            <span className="flex items-center gap-1 text-sm text-gray-500">
                              <Clock className="w-4 h-4" />
                              {task.estimatedTime}
                            </span>

                            {activeTab === 'available' && (
                              <Button
                                onClick={() => {
                                  setSelectedTask(task);
                                  setShowTaskDetails(true);
                                }}
                                className="ml-auto bg-emerald-500 hover:bg-emerald-600 text-white rounded-full text-sm"
                              >
                                Accept Task
                              </Button>
                            )}

                            {activeTab === 'mytasks' && task.status === 'picked_up' && (
                              <Button
                                onClick={() => handleMarkInTransit(task.id)}
                                className="ml-auto bg-blue-500 hover:bg-blue-600 text-white rounded-full text-sm"
                              >
                                Start Delivery
                              </Button>
                            )}

                            {activeTab === 'mytasks' && task.status === 'in_transit' && (
                              <Button
                                onClick={() => handleMarkDelivered(task.id)}
                                className="ml-auto bg-emerald-500 hover:bg-emerald-600 text-white rounded-full text-sm"
                              >
                                <CheckCircle2 className="w-4 h-4 mr-1" />
                                Mark Delivered
                              </Button>
                            )}

                            {activeTab === 'completed' && (
                              <span className="ml-auto text-sm text-gray-500">
                                Delivered {task.deliveredAt?.toLocaleDateString()}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))
                )}
              </div>
            </div>
          </motion.div>

          {/* Sidebar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="space-y-6"
          >
            {/* Map */}
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="h-12 bg-teal-500 flex items-center px-4">
                <h3 className="font-semibold text-white flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  Live Map
                </h3>
              </div>
              <LiveMap height="250px" />
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
              <h3 className="font-semibold text-gray-900 mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <button
                  onClick={() => setActiveTab('available')}
                  className="w-full flex items-center gap-3 p-3 rounded-xl bg-emerald-50 text-emerald-700 hover:bg-emerald-100 transition-colors"
                >
                  <Package className="w-5 h-5" />
                  <span className="font-medium">Find new tasks</span>
                </button>
                <button className="w-full flex items-center gap-3 p-3 rounded-xl bg-gray-50 text-gray-700 hover:bg-gray-100 transition-colors">
                  <Calendar className="w-5 h-5" />
                  <span className="font-medium">Set availability</span>
                </button>
                <button className="w-full flex items-center gap-3 p-3 rounded-xl bg-gray-50 text-gray-700 hover:bg-gray-100 transition-colors">
                  <TrendingUp className="w-5 h-5" />
                  <span className="font-medium">View earnings</span>
                </button>
              </div>
            </div>

            {/* Tips */}
            <div className="bg-teal-50 rounded-3xl p-6">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-teal-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Star className="w-4 h-4 text-teal-600" />
                </div>
                <div>
                  <h4 className="font-medium text-teal-900 text-sm">Pro Tip</h4>
                  <p className="text-teal-700 text-sm mt-1">
                    Plan your route to pick up multiple donations in one trip for maximum efficiency!
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Task Details Dialog */}
      <Dialog open={showTaskDetails} onOpenChange={setShowTaskDetails}>
        <DialogContent className="rounded-3xl max-w-md">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold">Task Details</DialogTitle>
          </DialogHeader>
          
          {selectedTask && (
            <div className="mt-4">
              <div className="bg-gray-100 rounded-2xl p-4 mb-4">
                <h4 className="font-semibold text-gray-900">{selectedTask.donation.foodName}</h4>
                <p className="text-sm text-gray-600 mt-1">{selectedTask.donation.description}</p>
                <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                  <span>{selectedTask.donation.quantity} {selectedTask.donation.quantityUnit}</span>
                </div>
              </div>

              <div className="space-y-3 mb-6">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-emerald-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-4 h-4 text-emerald-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Pickup</p>
                    <p className="text-sm text-gray-600">{selectedTask.pickupLocation}</p>
                    <p className="text-xs text-gray-500">{selectedTask.pickupAddress}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Heart className="w-4 h-4 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Delivery</p>
                    <p className="text-sm text-gray-600">{selectedTask.deliveryLocation}</p>
                    <p className="text-xs text-gray-500">{selectedTask.deliveryAddress}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-amber-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Navigation className="w-4 h-4 text-amber-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Route</p>
                    <p className="text-sm text-gray-600">{selectedTask.estimatedDistance} • {selectedTask.estimatedTime}</p>
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <Button
                  variant="outline"
                  onClick={() => setShowTaskDetails(false)}
                  className="flex-1 rounded-xl"
                >
                  Cancel
                </Button>
                <Button
                  onClick={() => handleAcceptTask(selectedTask)}
                  className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl"
                >
                  <Truck className="w-4 h-4 mr-2" />
                  Accept Task
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};
