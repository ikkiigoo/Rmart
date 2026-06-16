import React, { useState, useCallback } from 'react';
import styled from 'styled-components';
import {
  Box,
  IconButton,
  LinearProgress,
  Alert,
  Button
} from '@mui/material';
import { Typography } from '../mui-v7-fixes';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import DeleteIcon from '@mui/icons-material/Delete';

interface ImageUploadProps {
  images: string[];
  onImagesChange: (images: string[]) => void;
  maxImages?: number;
  maxSizePerImage?: number; // in MB
}

const UploadArea = styled.div<{ isDragOver: boolean }>`
  border: 2px dashed ${props => props.isDragOver ? '#007AFF' : '#ddd'};
  border-radius: 8px;
  padding: 40px;
  text-align: center;
  background-color: ${props => props.isDragOver ? 'rgba(0, 122, 255, 0.1)' : 'rgba(0, 122, 255, 0.05)'};
  cursor: pointer;
  transition: all 0.2s ease;
  user-select: none;
  
  &:hover {
    background-color: rgba(0, 122, 255, 0.1);
    border-color: #007AFF;
    transform: translateY(-2px);
  }
  
  &:active {
    transform: translateY(0);
  }
`;

const HiddenInput = styled.input`
  position: absolute;
  opacity: 0;
  width: 0;
  height: 0;
  pointer-events: none;
`;

const ImagePreview = styled.img`
  width: 120px;
  height: 120px;
  object-fit: cover;
  border-radius: 8px;
  border: 2px solid #ddd;
`;

const ImageContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
  gap: 15px;
  margin-top: 20px;
`;

const ImageWrapper = styled.div`
  position: relative;
  display: inline-block;
`;

const DeleteButton = styled(IconButton)`
  position: absolute;
  top: -10px;
  right: -10px;
  background-color: #f44336;
  color: white;
  width: 30px;
  height: 30px;
  
  &:hover {
    background-color: #d32f2f;
  }
`;

const ImageUpload: React.FC<ImageUploadProps> = ({
  images,
  onImagesChange,
  maxImages = 5,
  maxSizePerImage = 5
}) => {
  const [isDragOver, setIsDragOver] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const validateFile = (file: File): string | null => {
    // Check file type
    if (!file.type.startsWith('image/')) {
      return 'Please select only image files';
    }

    // Check file size
    const sizeInMB = file.size / (1024 * 1024);
    if (sizeInMB > maxSizePerImage) {
      return `File size must be less than ${maxSizePerImage}MB`;
    }

    return null;
  };

  const processFiles = useCallback(async (files: FileList) => {
    setError(null);
    setUploading(true);

    const newImages: string[] = [];
    const errors: string[] = [];

    // Check if adding these files would exceed max images
    if (images.length + files.length > maxImages) {
      setError(`Maximum ${maxImages} images allowed`);
      setUploading(false);
      return;
    }

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const validationError = validateFile(file);
      
      if (validationError) {
        errors.push(`${file.name}: ${validationError}`);
        continue;
      }

      try {
        const dataUrl = await new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = (e) => resolve(e.target?.result as string);
          reader.onerror = reject;
          reader.readAsDataURL(file);
        });
        
        newImages.push(dataUrl);
      } catch (err) {
        errors.push(`${file.name}: Failed to process file`);
      }
    }

    if (errors.length > 0) {
      setError(errors.join(', '));
    }

    if (newImages.length > 0) {
      onImagesChange([...images, ...newImages]);
    }

    setUploading(false);
  }, [images, maxImages, maxSizePerImage, onImagesChange]);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      processFiles(files);
    }
    // Reset input value to allow selecting the same file again
    e.target.value = '';
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    
    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      processFiles(files);
    }
  };

  const removeImage = (index: number) => {
    const newImages = images.filter((_, i) => i !== index);
    onImagesChange(newImages);
  };
  
  const openFilePicker = () => {
    const input = document.getElementById('image-upload') as HTMLInputElement;
    if (input) {
      input.click();
    }
  };

  return (
    <Box>
      <HiddenInput
        id="image-upload"
        type="file"
        multiple
        accept="image/*,image/jpeg,image/jpg,image/png,image/gif,image/webp"
        onChange={handleFileSelect}
        style={{ display: 'none' }}
      />
      
      <label htmlFor="image-upload" style={{ cursor: 'pointer' }}>
        <UploadArea
          isDragOver={isDragOver}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={openFilePicker}
        >
          <CloudUploadIcon sx={{ fontSize: 48, color: '#007AFF', mb: 2 }} />
          <Typography variant="h6" color="#007AFF">
            {isDragOver ? 'Drop images here' : 'Click to upload or drag & drop'}
          </Typography>
          <Typography variant="body2" color="textSecondary">
            Support: JPG, PNG, GIF (Max {maxSizePerImage}MB each, {maxImages} images max)
          </Typography>
          <Typography variant="caption" color="textSecondary">
            {images.length}/{maxImages} images uploaded
          </Typography>
        </UploadArea>
      </label>
      
      <Box sx={{ mt: 2, textAlign: 'center' }}>
        <Button
          variant="outlined"
          startIcon={<CloudUploadIcon />}
          onClick={openFilePicker}
          disabled={images.length >= maxImages}
        >
          Choose Files from Device
        </Button>
      </Box>

      {uploading && (
        <Box sx={{ mt: 2 }}>
          <LinearProgress />
          <Typography variant="body2" color="textSecondary" sx={{ mt: 1 }}>
            Processing images...
          </Typography>
        </Box>
      )}

      {error && (
        <Alert severity="error" sx={{ mt: 2 }}>
          {error}
        </Alert>
      )}

      {images.length > 0 && (
        <ImageContainer>
          {images.map((image, index) => (
            <ImageWrapper key={index}>
              <ImagePreview src={image} alt={`Product ${index + 1}`} />
              <DeleteButton onClick={() => removeImage(index)}>
                <DeleteIcon fontSize="small" />
              </DeleteButton>
            </ImageWrapper>
          ))}
        </ImageContainer>
      )}
    </Box>
  );
};

export default ImageUpload;