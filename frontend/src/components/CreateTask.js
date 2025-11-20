import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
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
  Stepper,
  Step,
  StepLabel,
  StepContent,
  Chip,
} from '@mui/material';
import {
  ArrowBack as ArrowBackIcon,
  Save as SaveIcon,
  Cancel as CancelIcon,
  Task as TaskIcon,
  Edit as EditIcon,
} from '@mui/icons-material';
import { theme } from '../theme';
import { ThemeProvider } from '@mui/material/styles';

const CreateTask = () => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    status: 'pending',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [activeStep, setActiveStep] = useState(0);

  const navigate = useNavigate();

  const steps = [
    {
      label: 'Basic Information',
      description: 'Enter task title and description',
    },
    {
      label: 'Settings',
      description: 'Set task status and preferences',
    },
    {
      label: 'Review',
      description: 'Review and create your task',
    },
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Validation
    if (!formData.title.trim()) {
      setError('Title is required');
      setLoading(false);
      return;
    }

    if (formData.title.trim().length < 3) {
      setError('Title must be at least 3 characters long');
      setLoading(false);
      return;
    }

    try {
      await tasksAPI.createTask(formData);
      toast.success('Task created successfully! 🎉');
      navigate('/dashboard');
    } catch (error) {
      setError(error.response?.data?.error || 'Failed to create task');
      toast.error('Failed to create task');
      console.error('Error creating task:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleNext = () => {
    if (activeStep === 0 && !formData.title.trim()) {
      setError('Title is required to proceed');
      return;
    }
    setError('');
    setActiveStep((prevStep) => prevStep + 1);
  };

  const handleBack = () => {
    setActiveStep((prevStep) => prevStep - 1);
  };

  const handleReset = () => {
    setFormData({
      title: '',
      description: '',
      status: 'pending',
    });
    setActiveStep(0);
    setError('');
  };

  const pageVariants = {
    initial: { opacity: 0, y: 20 },
    in: { opacity: 1, y: 0 },
    out: { opacity: 0, y: -20 }
  };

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
                  onClick={() => navigate('/dashboard')}
                  sx={{ 
                    color: 'white',
                    '&:hover': { bgcolor: 'rgba(255, 255, 255, 0.1)' }
                  }}
                >
                  <ArrowBackIcon />
                </IconButton>
                <TaskIcon sx={{ fontSize: 40 }} />
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                    Create New Task
                  </Typography>
                  <Typography variant="subtitle1" sx={{ opacity: 0.9 }}>
                    Add a new task to your productivity workflow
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
              <Typography color="text.primary">Create Task</Typography>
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

              {/* Stepper */}
              <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
                {steps.map((step, index) => (
                  <Step key={step.label}>
                    <StepLabel>{step.label}</StepLabel>
                  </Step>
                ))}
              </Stepper>

              {/* Form Content */}
              <Box component="form" onSubmit={handleSubmit} sx={{ mt: 2 }}>
                {/* Step 0: Basic Information */}
                {activeStep === 0 && (
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5 }}
                  >
                    <Card sx={{ border: '1px solid', borderColor: 'divider', mb: 3 }}>
                      <CardContent>
                        <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <TaskIcon color="primary" />
                          Basic Information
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
                          disabled={loading}
                          placeholder="Enter a descriptive task title..."
                          sx={{ mb: 2 }}
                          helperText="Choose a clear, concise title that describes your task"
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
                          disabled={loading}
                          placeholder="Provide additional details about your task..."
                          helperText="Add context, requirements, or any relevant information"
                        />
                      </CardContent>
                    </Card>
                  </motion.div>
                )}

                {/* Step 1: Settings */}
                {activeStep === 1 && (
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5 }}
                  >
                    <Card sx={{ border: '1px solid', borderColor: 'divider', mb: 3 }}>
                      <CardContent>
                        <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <EditIcon color="primary" />
                          Task Settings
                        </Typography>
                        
                        <FormControl fullWidth sx={{ mb: 2 }}>
                          <InputLabel>Initial Status</InputLabel>
                          <Select
                            name="status"
                            value={formData.status}
                            onChange={handleChange}
                            label="Initial Status"
                            disabled={loading}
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
                            Select the current status of your task
                          </FormHelperText>
                        </FormControl>
                      </CardContent>
                    </Card>
                  </motion.div>
                )}

                {/* Step 2: Review */}
                {activeStep === 2 && (
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5 }}
                  >
                    <Card sx={{ border: '1px solid', borderColor: 'divider', mb: 3 }}>
                      <CardContent>
                        <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <SaveIcon color="primary" />
                          Review Your Task
                        </Typography>
                        
                        <Box sx={{ mt: 2 }}>
                          <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                            Title
                          </Typography>
                          <Typography variant="body1" sx={{ mb: 2, fontWeight: 'medium' }}>
                            {formData.title || 'No title provided'}
                          </Typography>

                          <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                            Description
                          </Typography>
                          <Typography variant="body1" sx={{ mb: 2 }}>
                            {formData.description || 'No description provided'}
                          </Typography>

                          <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                            Status
                          </Typography>
                          <Chip 
                            label={formData.status} 
                            color={
                              formData.status === 'pending' ? 'warning' :
                              formData.status === 'in-progress' ? 'info' : 'success'
                            }
                            sx={{ fontWeight: 'medium' }}
                          />
                        </Box>
                      </CardContent>
                    </Card>
                  </motion.div>
                )}

                {/* Navigation Buttons */}
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 4 }}>
                  <Box>
                    {activeStep > 0 && (
                      <Button onClick={handleBack} disabled={loading}>
                        Back
                      </Button>
                    )}
                    {activeStep === steps.length - 1 ? (
                      <Button
                        onClick={handleReset}
                        disabled={loading}
                        sx={{ ml: 1 }}
                      >
                        Reset
                      </Button>
                    ) : (
                      <Button
                        onClick={handleNext}
                        variant="outlined"
                        disabled={loading}
                        sx={{ ml: 1 }}
                      >
                        Next
                      </Button>
                    )}
                  </Box>
                  
                  <Box>
                    <Button
                      onClick={() => navigate('/dashboard')}
                      disabled={loading}
                      startIcon={<CancelIcon />}
                      sx={{ mr: 1 }}
                    >
                      Cancel
                    </Button>
                    <Button
                      type="submit"
                      variant="contained"
                      disabled={loading || activeStep !== 2}
                      startIcon={loading ? <CircularProgress size={20} /> : <SaveIcon />}
                      sx={{
                        background: 'linear-gradient(45deg, #667eea 30%, #764ba2 90%)',
                        '&:hover': {
                          background: 'linear-gradient(45deg, #5a67d8 30%, #6b46c1 90%)',
                        },
                      }}
                    >
                      {loading ? 'Creating...' : 'Create Task'}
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

export default CreateTask;