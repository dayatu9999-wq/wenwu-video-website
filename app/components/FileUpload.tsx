'use client'

import { useState, useEffect, useCallback } from 'react'
import { Upload, X, Image as ImageIcon } from 'lucide-react'

interface FileUploadProps {
  onUpload: (urls: string[]) => void
  multiple?: boolean
  accept?: string
  label?: string
}

export function FileUpload({ onUpload, multiple = false, accept = "image/*,video/*", label = "上传文件" }: FileUploadProps) {
  const [uploading, setUploading] = useState(false)
  const [previewUrls, setPreviewUrls] = useState<string[]>([])

  const handleFileChange = useCallback(async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (!files || files.length === 0) return

    setUploading(true)
    const uploadedUrls: string[] = []

    try {
      const token = localStorage.getItem('adminToken')
      
      for (let i = 0; i < files.length; i++) {
        const file = files[i]
        const formData = new FormData()
        formData.append(multiple ? 'images' : 'file', file)

        const response = await fetch('/api/upload', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${token}`
          },
          body: formData
        })

        if (response.ok) {
          const data = await response.json()
          uploadedUrls.push(data.url)
        }
      }

      setPreviewUrls(prev => [...prev, ...uploadedUrls])
      onUpload(uploadedUrls)
    } catch (error) {
      console.error('Upload error:', error)
      alert('上传失败')
    } finally {
      setUploading(false)
    }
  }, [multiple, onUpload])

  const removeFile = (index: number) => {
    setPreviewUrls(prev => prev.filter((_, i) => i !== index))
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <label className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg cursor-pointer hover:bg-primary-700 transition">
          <Upload className="w-4 h-4" />
          {uploading ? '上传中...' : label}
          <input
            type="file"
            multiple={multiple}
            accept={accept}
            onChange={handleFileChange}
            disabled={uploading}
            className="hidden"
          />
        </label>
      </div>

      {previewUrls.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {previewUrls.map((url, index) => (
            <div key={index} className="relative">
              {url.match(/\.(mp4|mov|avi|webm)$/i) ? (
                <video src={url} className="w-20 h-20 object-cover rounded-lg" />
              ) : (
                <img src={url} alt="" className="w-20 h-20 object-cover rounded-lg" />
              )}
              <button
                onClick={() => removeFile(index)}
                className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white rounded-full text-xs flex items-center justify-center"
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default FileUpload
