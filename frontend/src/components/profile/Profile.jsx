import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { userAPI } from '../../services/api';
import {
  Container,
  Paper,
  Typography,
  Box,
  Grid,
  TextField,
  Button,
  Alert,
  Avatar,
  Divider,
  Card,
  CardContent,
  AppBar,
  Toolbar,
  IconButton,
  Menu,
  MenuItem,
  Chip,
  LinearProgress,
  Fade,
  Backdrop,
} from '@mui/material';
import {
  Edit,
  Save,
  Cancel,
  AccountCircle,
  ExitToApp,
  Person,
  Email,
  Phone,
  Work,
  Business,
  Timeline,
  Code,
  Info,
  BadgeOutlined,
  LocationOnOutlined,
  CalendarTodayOutlined,
  TrendingUpOutlined,
} from '@mui/icons-material';

const Profile = () => {
  const [userProfile, setUserProfile] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [editData, setEditData] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [anchorEl, setAnchorEl] = useState(null);

  const { user, logout } = useAuth();

  useEffect(() => {
    fetchUserProfile();
  }, []);

  const fetchUserProfile = async () => {
    try {
      setLoading(true);
      const response = await userAPI.getProfile();
      if (response.data.success) {
        setUserProfile(response.data.data);
        setEditData(response.data.data);
      }
    } catch (error) {
      setError('Failed to load profile data');
      console.error('Profile fetch error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = () => {
    setEditMode(true);
    setError('');
    setSuccess('');
  };

  const handleCancel = () => {
    setEditMode(false);
    setEditData(userProfile);
  };

  const handleChange = (e) => {
    setEditData({
      ...editData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = async () => {
    try {
      setSaving(true);
      setError('');
      
      const updateData = {
        firstName: editData.firstName,
        lastName: editData.lastName,
        phoneNumber: editData.phoneNumber,
        position: editData.position,
        company: editData.company,
        experience: editData.experience ? parseInt(editData.experience) : null,
        skills: editData.skills,
        bio: editData.bio,
      };

      const response = await userAPI.updateProfile(updateData);
      
      if (response.data.success) {
        setUserProfile(response.data.data);
        setEditMode(false);
        setSuccess('Profile updated successfully!');
        setTimeout(() => setSuccess(''), 5000);
      }
    } catch (error) {
      setError('Failed to update profile');
      console.error('Profile update error:', error);
    } finally {
      setSaving(false);
    }
  };

  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    logout();
    handleMenuClose();
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="100vh">
        <Typography>Loading...</Typography>
      </Box>
    );
  }

  const skillsArray = userProfile?.skills ? userProfile.skills.split(',').map(skill => skill.trim()) : [];
  
  const getExperienceLevel = (years) => {
    if (!years) return { level: 'Entry Level', progress: 20 };
    if (years <= 2) return { level: 'Junior', progress: 40 };
    if (years <= 5) return { level: 'Mid-Level', progress: 60 };
    if (years <= 10) return { level: 'Senior', progress: 80 };
    return { level: 'Expert', progress: 100 };
  };

  const experienceInfo = getExperienceLevel(userProfile?.experience);

  return (
    <Box sx={{ 
      minHeight: '100vh', 
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      position: 'relative',
    }}>
      {/* Background Pattern */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'radial-gradient(circle at 20% 80%, rgba(120, 119, 198, 0.3) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(255, 255, 255, 0.15) 0%, transparent 50%)',
          pointerEvents: 'none',
        }}
      />
      
      {/* App Bar */}
      <AppBar 
        position="static" 
        elevation={0}
        sx={{ 
          background: 'rgba(255,255,255,0.1)',
          backdropFilter: 'blur(20px)',
          borderBottom: '1px solid rgba(255,255,255,0.2)',
        }}
      >
        <Toolbar>
          <Box sx={{ display: 'flex', alignItems: 'center', flexGrow: 1 }}>
            <BadgeOutlined sx={{ mr: 2 }} />
            <Typography variant="h6" component="div" fontWeight="600">
              Recruitment Platform
            </Typography>
          </Box>
          <IconButton
            size="large"
            edge="end"
            color="inherit"
            onClick={handleMenuOpen}
            sx={{ 
              backgroundColor: 'rgba(255,255,255,0.1)',
              '&:hover': { backgroundColor: 'rgba(255,255,255,0.2)' }
            }}
          >
            <AccountCircle />
          </IconButton>
          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleMenuClose}
            anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
            PaperProps={{
              elevation: 20,
              sx: {
                borderRadius: 2,
                mt: 1,
                backdropFilter: 'blur(20px)',
              }
            }}
          >
            <MenuItem 
              onClick={handleLogout}
              sx={{ borderRadius: 1, mx: 1 }}
            >
              <ExitToApp sx={{ mr: 2 }} />
              Logout
            </MenuItem>
          </Menu>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ py: 4, position: 'relative', zIndex: 1 }}>
        <Fade in={true} timeout={600}>
          <Box>
            {error && (
              <Alert 
                severity="error" 
                sx={{ 
                  mb: 3, 
                  borderRadius: 2,
                  backgroundColor: 'rgba(211, 47, 47, 0.1)',
                  backdropFilter: 'blur(10px)',
                }}
              >
                {error}
              </Alert>
            )}

            {success && (
              <Alert 
                severity="success" 
                sx={{ 
                  mb: 3, 
                  borderRadius: 2,
                  backgroundColor: 'rgba(46, 125, 50, 0.1)',
                  backdropFilter: 'blur(10px)',
                }}
              >
                {success}
              </Alert>
            )}

            <Grid container spacing={4}>
              {/* Profile Header Card */}
              <Grid item xs={12}>
                <Card 
                  elevation={24}
                  sx={{ 
                    borderRadius: 4,
                    background: 'rgba(255,255,255,0.95)',
                    backdropFilter: 'blur(20px)',
                    overflow: 'hidden',
                  }}
                >
                  <CardContent sx={{ p: 5 }}>
                    <Box display="flex" alignItems="center" justifyContent="space-between" flexWrap="wrap" gap={3}>
                      <Box display="flex" alignItems="center" gap={3} flexWrap="wrap">
                        <Avatar 
                          sx={{ 
                            width: 100, 
                            height: 100, 
                            background: 'linear-gradient(45deg, #667eea 30%, #764ba2 90%)',
                            fontSize: '2rem',
                            fontWeight: 'bold',
                          }}
                        >
                          {userProfile?.firstName?.charAt(0)}{userProfile?.lastName?.charAt(0)}
                        </Avatar>
                        <Box>
                          <Typography variant="h3" fontWeight="bold" color="primary">
                            {userProfile?.firstName} {userProfile?.lastName}
                          </Typography>
                          <Typography variant="h5" color="text.secondary" sx={{ mb: 1 }}>
                            {userProfile?.position || 'Professional'}
                          </Typography>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap' }}>
                            {userProfile?.company && (
                              <Chip 
                                icon={<Business />} 
                                label={userProfile.company}
                                variant="outlined"
                                color="primary"
                              />
                            )}
                            <Chip 
                              icon={<TrendingUpOutlined />} 
                              label={experienceInfo.level}
                              color="secondary"
                            />
                          </Box>
                        </Box>
                      </Box>
                      
                      {!editMode ? (
                        <Button
                          variant="contained"
                          startIcon={<Edit />}
                          onClick={handleEdit}
                          size="large"
                          sx={{
                            borderRadius: 3,
                            px: 4,
                            py: 1.5,
                            background: 'linear-gradient(45deg, #667eea 30%, #764ba2 90%)',
                            '&:hover': {
                              transform: 'translateY(-2px)',
                              boxShadow: '0 8px 25px rgba(102, 126, 234, 0.3)',
                            },
                          }}
                        >
                          Edit Profile
                        </Button>
                      ) : (
                        <Box sx={{ display: 'flex', gap: 2 }}>
                          <Button
                            variant="contained"
                            startIcon={<Save />}
                            onClick={handleSave}
                            disabled={saving}
                            sx={{
                              borderRadius: 2,
                              background: 'linear-gradient(45deg, #4caf50 30%, #2e7d32 90%)',
                            }}
                          >
                            {saving ? 'Saving...' : 'Save'}
                          </Button>
                          <Button
                            variant="outlined"
                            startIcon={<Cancel />}
                            onClick={handleCancel}
                            sx={{ borderRadius: 2 }}
                          >
                            Cancel
                          </Button>
                        </Box>
                      )}
                    </Box>
                    
                    {/* Experience Progress Bar */}
                    <Box sx={{ mt: 4 }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                        <Typography variant="body2" color="text.secondary">
                          Experience Level
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {userProfile?.experience || 0} years
                        </Typography>
                      </Box>
                      <LinearProgress 
                        variant="determinate" 
                        value={experienceInfo.progress} 
                        sx={{ 
                          height: 8, 
                          borderRadius: 4,
                          backgroundColor: 'rgba(0,0,0,0.1)',
                          '& .MuiLinearProgress-bar': {
                            borderRadius: 4,
                            background: 'linear-gradient(45deg, #667eea 30%, #764ba2 90%)',
                          }
                        }} 
                      />
                    </Box>
                  </CardContent>
                </Card>
              </Grid>

              {/* Profile Details */}
              <Grid item xs={12} md={8}>
                <Card 
                  elevation={24}
                  sx={{ 
                    borderRadius: 4,
                    background: 'rgba(255,255,255,0.95)',
                    backdropFilter: 'blur(20px)',
                  }}
                >
                  <CardContent sx={{ p: 4 }}>
                    <Typography variant="h5" fontWeight="bold" mb={3} color="primary">
                      Personal Information
                    </Typography>
                    
                    <Grid container spacing={3}>
                      <Grid item xs={12} sm={6}>
                        <TextField
                          fullWidth
                          name="firstName"
                          label="First Name"
                          value={editData?.firstName || ''}
                          onChange={handleChange}
                          disabled={!editMode}
                          variant="outlined"
                          sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                          InputProps={{
                            startAdornment: <Person color="primary" sx={{ mr: 1 }} />,
                          }}
                        />
                      </Grid>
                      
                      <Grid item xs={12} sm={6}>
                        <TextField
                          fullWidth
                          name="lastName"
                          label="Last Name"
                          value={editData?.lastName || ''}
                          onChange={handleChange}
                          disabled={!editMode}
                          variant="outlined"
                          sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                          InputProps={{
                            startAdornment: <Person color="primary" sx={{ mr: 1 }} />,
                          }}
                        />
                      </Grid>
                      
                      <Grid item xs={12}>
                        <TextField
                          fullWidth
                          name="email"
                          label="Email Address"
                          value={editData?.email || ''}
                          disabled={true}
                          variant="outlined"
                          helperText="Email cannot be changed"
                          sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                          InputProps={{
                            startAdornment: <Email color="primary" sx={{ mr: 1 }} />,
                          }}
                        />
                      </Grid>
                      
                      <Grid item xs={12}>
                        <TextField
                          fullWidth
                          name="phoneNumber"
                          label="Phone Number"
                          value={editData?.phoneNumber || ''}
                          onChange={handleChange}
                          disabled={!editMode}
                          variant="outlined"
                          sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                          InputProps={{
                            startAdornment: <Phone color="primary" sx={{ mr: 1 }} />,
                          }}
                        />
                      </Grid>
                    </Grid>

                    <Divider sx={{ my: 4 }} />

                    <Typography variant="h5" fontWeight="bold" mb={3} color="primary">
                      Professional Information
                    </Typography>
                    
                    <Grid container spacing={3}>
                      <Grid item xs={12} sm={6}>
                        <TextField
                          fullWidth
                          name="position"
                          label="Current Position"
                          value={editData?.position || ''}
                          onChange={handleChange}
                          disabled={!editMode}
                          variant="outlined"
                          sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                          InputProps={{
                            startAdornment: <Work color="primary" sx={{ mr: 1 }} />,
                          }}
                        />
                      </Grid>
                      
                      <Grid item xs={12} sm={6}>
                        <TextField
                          fullWidth
                          name="company"
                          label="Company"
                          value={editData?.company || ''}
                          onChange={handleChange}
                          disabled={!editMode}
                          variant="outlined"
                          sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                          InputProps={{
                            startAdornment: <Business color="primary" sx={{ mr: 1 }} />,
                          }}
                        />
                      </Grid>
                      
                      <Grid item xs={12} sm={6}>
                        <TextField
                          fullWidth
                          name="experience"
                          type="number"
                          label="Years of Experience"
                          value={editData?.experience || ''}
                          onChange={handleChange}
                          disabled={!editMode}
                          variant="outlined"
                          inputProps={{ min: 0, max: 50 }}
                          sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                          InputProps={{
                            startAdornment: <Timeline color="primary" sx={{ mr: 1 }} />,
                          }}
                        />
                      </Grid>
                      
                      <Grid item xs={12}>
                        <TextField
                          fullWidth
                          name="skills"
                          label="Skills"
                          value={editData?.skills || ''}
                          onChange={handleChange}
                          disabled={!editMode}
                          variant="outlined"
                          placeholder="e.g. Java, React, Node.js, MongoDB"
                          sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                          InputProps={{
                            startAdornment: <Code color="primary" sx={{ mr: 1 }} />,
                          }}
                        />
                      </Grid>
                      
                      <Grid item xs={12}>
                        <TextField
                          fullWidth
                          name="bio"
                          label="Professional Bio"
                          value={editData?.bio || ''}
                          onChange={handleChange}
                          disabled={!editMode}
                          variant="outlined"
                          multiline
                          rows={4}
                          sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                          InputProps={{
                            startAdornment: <Info color="primary" sx={{ mr: 1, alignSelf: 'flex-start', mt: 1 }} />,
                          }}
                        />
                      </Grid>
                    </Grid>
                  </CardContent>
                </Card>
              </Grid>

              {/* Enhanced Profile Summary & Skills */}
              <Grid item xs={12} md={4}>
                <Grid container spacing={3}>
                  {/* Profile Summary Card */}
                  <Grid item xs={12}>
                    <Card 
                      elevation={24}
                      sx={{ 
                        borderRadius: 4,
                        background: 'rgba(255,255,255,0.95)',
                        backdropFilter: 'blur(20px)',
                      }}
                    >
                      <CardContent sx={{ p: 3 }}>
                        <Typography variant="h6" fontWeight="bold" mb={3} color="primary">
                          Profile Overview
                        </Typography>
                        
                        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                          <CalendarTodayOutlined color="primary" sx={{ mr: 2 }} />
                          <Box>
                            <Typography variant="body2" color="text.secondary">
                              Member Since
                            </Typography>
                            <Typography variant="body1" fontWeight="500">
                              {new Date(userProfile?.createdAt).toLocaleDateString()}
                            </Typography>
                          </Box>
                        </Box>
                        
                        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                          <TrendingUpOutlined color="primary" sx={{ mr: 2 }} />
                          <Box>
                            <Typography variant="body2" color="text.secondary">
                              Last Updated
                            </Typography>
                            <Typography variant="body1" fontWeight="500">
                              {new Date(userProfile?.updatedAt).toLocaleDateString()}
                            </Typography>
                          </Box>
                        </Box>
                        
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                          <LocationOnOutlined color="primary" sx={{ mr: 2 }} />
                          <Box>
                            <Typography variant="body2" color="text.secondary">
                              Profile Status
                            </Typography>
                            <Chip 
                              label="Active" 
                              color="success" 
                              size="small"
                              sx={{ fontWeight: 'bold' }}
                            />
                          </Box>
                        </Box>
                      </CardContent>
                    </Card>
                  </Grid>

                  {/* Skills Card */}
                  {skillsArray.length > 0 && (
                    <Grid item xs={12}>
                      <Card 
                        elevation={24}
                        sx={{ 
                          borderRadius: 4,
                          background: 'rgba(255,255,255,0.95)',
                          backdropFilter: 'blur(20px)',
                        }}
                      >
                        <CardContent sx={{ p: 3 }}>
                          <Typography variant="h6" fontWeight="bold" mb={3} color="primary">
                            Skills & Expertise
                          </Typography>
                          
                          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                            {skillsArray.map((skill, index) => (
                              <Chip
                                key={index}
                                label={skill}
                                variant="outlined"
                                color="primary"
                                size="small"
                                sx={{
                                  borderRadius: 2,
                                  '&:hover': {
                                    backgroundColor: 'rgba(102, 126, 234, 0.1)',
                                  }
                                }}
                              />
                            ))}
                          </Box>
                        </CardContent>
                      </Card>
                    </Grid>
                  )}
                </Grid>
              </Grid>
            </Grid>
          </Box>
        </Fade>
      </Container>
    </Box>
  );
};

export default Profile;