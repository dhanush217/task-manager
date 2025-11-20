import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { tasksAPI } from '../utils/api';
import toast from 'react-hot-toast';
import {
  Container,
  Paper,
  TextField,
  Button,
  Typography,
  Box,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormHelperText,
  Card,
  CardContent,
  CircularProgress,
  Alert,
  Breadcrumbs,
  Link,
  IconButton,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from '@mui/material';
import {
  ArrowBack as ArrowBackIcon,
  Save as SaveIcon,
  Cancel as CancelIcon,
  Edit as EditIcon,
  Task as TaskIcon,
} from '@mui/icons-material';
import { theme } from '../theme';
import { ThemeProvider } from '@mui/material/styles';

const EditTask = () => {
  const { id } = useParams();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    status: 'pending',
  });
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [error, setError] = useState('');
  const [unsavedChanges, setUnsavedChanges] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    fetchTask();
  }, [id]); // eslint-disable-line react-hooks/exhaustive-deps

  const fetchTask = async () => {
    try {
      setLoading(true);
      const response = await tasksAPI.getTask(id);
      const task = response.data.task;
      setFormData({
        title: task.title,
        description: task.description || '',
        status: task.status,
      });
      setError('');
    } catch (error) {
      setError(error.response?.data?.error || 'Failed to fetch task');
      console.error('Error fetching task:', error);
      toast.error('Failed to load task');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setUnsavedChanges(true);
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setUpdating(true);

    // Validation
    if (!formData.title.trim()) {
      setError('Title is required');
      setUpdating(false);
      return;
    }

    if (formData.title.trim().length < 3) {
      setError('Title must be at least 3 characters long');
      setUpdating(false);
      return;
    }

    try {
      await tasksAPI.updateTask(id, formData);
      toast.success('Task updated successfully! 🎉');
      setUnsavedChanges(false);
      navigate('/dashboard');
    } catch (error) {
      setError(error.response?.data?.error || 'Failed to update task');
      toast.error('Failed to update task');
      console.error('Error updating task:', error);
    } finally {
      setUpdating(false);
    }
  };

  const handleBack = () => {
    if (unsavedChanges) {
      if (window.confirm('You have unsaved changes. Are you sure you want to leave?')) {
        navigate('/dashboard');
      }
    } else {
      navigate('/dashboard');
    }
  };

  const pageVariants = {
    initial: { opacity: 0, y: 20 },
    in: { opacity: 1, y: 0 },
    out: { opacity: 0, y: -20 }
  };

  if (loading) {
    return (
      <ThemeProvider theme={theme}>
        <Container maxWidth="md">
          <Box 
            sx={{ 
              display: 'flex', 
              justifyContent: 'center', 
              alignItems: 'center', 
              minHeight: '100vh' 
            }}
          >
            <CircularProgress size={60} />
          </Box>
        </Container>
      </ThemeProvider>
    );
  }

  return (
    <ThemeProvider theme={theme}>
      <motion.div
        initial="initial"
        animate="in"
        variants={pageVariants}
        transition={{ duration: 0.5 }}
      >
        <Container maxWidth="md">
          <Box sx={{ minHeight: '100vh', py: 4 }}>
            {/* Header */}
            <Paper 
              elevation={3}
              sx={{ 
                p: 3, 
                mb: 3, 
                borderRadius: 2,
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <IconButton 
                  onClick={handleBack}
                  sx={{ 
                    color: 'white',
                    '&:hover': { bgcolor: 'rgba(255, 255, 255, 0.1)' }
                  }}
                >
                  <ArrowBackIcon />
                </IconButton>
                <EditIcon sx={{ fontSize: 40 }} />
                <Box sx={{ flex: 1 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                      Edit Task
                    </Typography>
                    {unsavedChanges && (
                      <Chip 
                        label="Unsaved Changes" 
                        color="warning" 
                        size="small"
                        sx={{ color: 'white' }}
                      />
                    )}
                  </Box>
                  <Typography variant="subtitle1" sx={{ opacity: 0.9 }}>
                    Modify your task details and settings
                  </Typography>
                </Box>
              </Box>
            </Paper>

            {/* Breadcrumbs */}
            <Breadcrumbs sx={{ mb: 3 }}>
              <Link 
                color="inherit" 
                href="#" 
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/dashboard');
                }}
              >
                Dashboard
              </Link>
              <Typography color="text.primary">Edit Task</Typography>
            </Breadcrumbs>

            <Paper elevation={3} sx={{ p: 4, borderRadius: 2 }}>
              {error && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <Alert 
                    severity="error" 
                    sx={{ 
                      mb: 3,
                      borderRadius: 2
                    }}
                  >
                    {error}
                  </Alert>
                </motion.div>
              )}

              <Box component="form" onSubmit={handleSubmit} sx={{ mt: 2 }}>
                {/* Basic Information Card */}
                <Card sx={{ border: '1px solid', borderColor: 'divider', mb: 3 }}>
                  <CardContent>
                    <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <TaskIcon color="primary" />
                      Task Information
                    </Typography>
                    
                    <TextField
                      margin="normal"
                      required
                      fullWidth
                      id="title"
                      label="Task Title"
                      name="title"
                      value={formData.title}
                      onChange={handleChange}
                      disabled={updating}
                      placeholder="Enter task title..."
                      sx={{ mb: 2 }}
                      helperText="Choose a clear, descriptive title for your task"
                    />

                    <TextField
                      margin="normal"
                      fullWidth
                      multiline
                      rows={4}
                      id="description"
                      label="Description"
                      name="description"
                      value={formData.description}
                      onChange={handleChange}
                      disabled={updating}
                      placeholder="Provide detailed information about your task..."
                      helperText="Add context, requirements, or any relevant details"
                    />
                  </CardContent>
                </Card>

                {/* Status Settings Card */}
                <Card sx={{ border: '1px solid', borderColor: 'divider', mb: 3 }}>
                  <CardContent>
                    <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <EditIcon color="primary" />
                      Task Status
                    </Typography>
                    
                    <FormControl fullWidth sx={{ mb: 2 }}>
                      <InputLabel>Current Status</InputLabel>
                      <Select
                        name="status"
                        value={formData.status}
                        onChange={handleChange}
                        label="Current Status"
                        disabled={updating}
                      >
                        <MenuItem value="pending">
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Box sx={{ 
                              width: 12, 
                              height: 12, 
                              borderRadius: '50%', 
                              bgcolor: 'warning.main' 
                            }} />
                            Pending - Ready to start
                          </Box>
                        </MenuItem>
                        <MenuItem value="in-progress">
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Box sx={{ 
                              width: 12, 
                              height: 12, 
                              borderRadius: '50%', 
                              bgcolor: 'info.main' 
                            }} />
                            In Progress - Currently working on it
                          </Box>
                        </MenuItem>
                        <MenuItem value="completed">
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Box sx={{ 
                              width: 12, 
                              height: 12, 
                              borderRadius: '50%', 
                              bgcolor: 'success.main' 
                            }} />
                            Completed - Task finished
                          </Box>
                        </MenuItem>
                      </Select>
                      <FormHelperText>
                        Update the current status of your task
                      </FormHelperText>
                    </FormControl>
                  </CardContent>
                </Card>

                {/* Current Status Display */}
                <Card sx={{ border: '1px solid', borderColor: 'divider', mb: 3, bgcolor: 'background.default' }}>
                  <CardContent>
                    <Typography variant="h6" gutterBottom>
                      Current Status Display
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                      <Chip 
                        label={formData.status} 
                        color={
                          formData.status === 'pending' ? 'warning' :
                          formData.status === 'in-progress' ? 'info' : 'success'
                        }
                        icon={
                          formData.status === 'pending' ? <TaskIcon /> :
                          formData.status === 'in-progress' ? <EditIcon /> :
                          <TaskIcon />
                        }
                        sx={{ fontWeight: 'medium', fontSize: '1rem' }}
                      />
                      <Typography variant="body2" color="text.secondary">
                        This is how your task status will appear on the dashboard
                      </Typography>
                    </Box>
                  </CardContent>
                </Card>

                {/* Action Buttons */}
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 4 }}>
                  <Button
                    onClick={handleBack}
                    disabled={updating}
                    startIcon={<CancelIcon />}
                    sx={{ 
                      color: 'text.secondary',
                      '&:hover': { 
                        bgcolor: 'action.hover' 
                      }
                    }}
                  >
                    Cancel
                  </Button>
                  
                  <Box>
                    <Button
                      type="submit"
                      variant="contained"
                      disabled={updating || !unsavedChanges}
                      startIcon={updating ? <CircularProgress size={20} /> : <SaveIcon />}
                      sx={{
                        background: 'linear-gradient(45deg, #667eea 30%, #764ba2 90%)',
                        '&:hover': {
                          background: 'linear-gradient(45deg, #5a67d8 30%, #6b46c1 90%)',
                        },
                        '&:disabled': {
                          background: 'action.disabledBackground',
                          color: 'action.disabled',
                        },
                      }}
                    >
                      {updating ? 'Updating...' : 'Update Task'}
                    </Button>
                  </Box>
                </Box>
              </Box>
            </Paper>
          </Box>
        </Container>
      </motion.div>
    </ThemeProvider>
  );
};

export default EditTask;