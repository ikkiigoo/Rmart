import React, { useRef } from 'react';
import styled from 'styled-components';
import { Box, Button, IconButton } from '@mui/material';
import { Typography } from '../mui-v7-fixes';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import DeleteIcon from '@mui/icons-material/Delete';

interface SimpleImageUploadProps {
  images: string[];
  onImagesChange: (images: string[]) => void;
}

const UploadButton = styled(Button)`
  border: 2px dashed #007AFF;
  padding: 40px;
  width: 100%;
  background-color: rgba(0, 122, 255, 0.05);
  
  &:hover {
    background-color: rgba(0, 122, 255, 0.1);
    border-color: #0053cb;
  }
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

const SimpleImageUpload: React.FC<SimpleImageUploadProps> = ({ images, onImagesChange }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      Array.from(files).forEach(file => {
        const reader = new FileReader();
        reader.onload = (event) => {
          if (event.target?.result) {
            onImagesChange([...images, event.target.result as string]);
          }
        };
        reader.readAsDataURL(file);
      });
    }
    // Reset input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const removeImage = (index: number) => {
    const newImages = images.filter((_, i) => i !== index);
    onImagesChange(newImages);
  };

  const openFileDialog = () => {
    fileInputRef.current?.click();
  };

  return (
    <Box>
      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept="image/*"
        onChange={handleFileSelect}
        style={{ display: 'none' }}
      />
      
      <UploadButton
        variant="outlined"
        onClick={openFileDialog}
        startIcon={<CloudUploadIcon />}
      >
        <Box sx={{ textAlign: 'center' }}>
          <Typography variant="h6" color="#007AFF">
            Click to Upload Images
          </Typography>
          <Typography variant="body2" color="textSecondary">
            Select multiple images from your device
          </Typography>
        </Box>
      </UploadButton>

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

export default SimpleImageUpload;