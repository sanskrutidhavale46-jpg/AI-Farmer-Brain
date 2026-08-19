import React, { useState } from 'react';
import { AppLanguage, FarmerProfile } from '../types';
import { translations } from '../translations';
import { User, X, Check, Save, MapPin, Sparkles } from 'lucide-react';

interface ProfileModalProps {
  language: AppLanguage;
  profile: FarmerProfile;
  isOpen: boolean;
  onClose: () => void;
  onSave: (updated: FarmerProfile) => void;
}

export const ProfileModal: React.FC<ProfileModalProps> = ({
  language,
  profile,
  isOpen,
  onClose,
  onSave,
}) => {
  const t = translations[language];

  const [formData, setFormData] = useState<FarmerProfile>({ ...profile });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs">
      <div className="w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-emerald-100 overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-emerald-800 to-green-800 text-white p-5 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-white/20 flex items-center justify-center">
              <User className="w-4 h-4 text-white" />
            </div>
            <div>
              <h2 className="text-base font-bold">Farmer Profile & Land Records</h2>
              <p className="text-[11px] text-emerald-200">Customizes all AI recommendations</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 hover:bg-white/20 rounded-lg text-emerald-100 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs font-semibold text-slate-700">
          <div className="space-y-1">
            <label className="block text-slate-700">Farmer Name</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-emerald-600 focus:outline-hidden font-normal text-xs text-slate-900"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="block text-slate-700">Village / Town</label>
              <input
                type="text"
                value={formData.village}
                onChange={(e) => setFormData({ ...formData, village: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-emerald-600 focus:outline-hidden font-normal text-xs text-slate-900"
                required
              />
            </div>
            <div className="space-y-1">
              <label className="block text-slate-700">District / State</label>
              <input
                type="text"
                value={`${formData.district}, ${formData.state}`}
                onChange={(e) => {
                  const parts = e.target.value.split(',');
                  setFormData({
                    ...formData,
                    district: parts[0]?.trim() || formData.district,
                    state: parts[1]?.trim() || formData.state,
                  });
                }}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-emerald-600 focus:outline-hidden font-normal text-xs text-slate-900"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="block text-slate-700">Land Size (Acres)</label>
              <input
                type="number"
                step="0.5"
                value={formData.landSizeAcres}
                onChange={(e) => setFormData({ ...formData, landSizeAcres: Number(e.target.value) })}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-emerald-600 focus:outline-hidden font-normal text-xs text-slate-900"
                required
              />
            </div>
            <div className="space-y-1">
              <label className="block text-slate-700">Primary Soil Type</label>
              <select
                value={formData.soilType}
                onChange={(e) => setFormData({ ...formData, soilType: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-emerald-600 focus:outline-hidden font-normal text-xs text-slate-900"
              >
                <option value="Medium Black Clay Loam">Medium Black Clay Loam</option>
                <option value="Deep Black Cotton Soil">Deep Black Cotton Soil</option>
                <option value="Alluvial Sandy Loam">Alluvial Sandy Loam</option>
                <option value="Red Laterite Soil">Red Laterite Soil</option>
              </select>
            </div>
          </div>

          <div className="space-y-1">
            <label className="block text-slate-700">Water Source</label>
            <select
              value={formData.waterSource}
              onChange={(e) => setFormData({ ...formData, waterSource: e.target.value })}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-emerald-600 focus:outline-hidden font-normal text-xs text-slate-900"
            >
              <option value="Borewell & Drip Irrigation">Borewell & Drip Irrigation</option>
              <option value="Canal & Farm Pond">Canal & Farm Pond</option>
              <option value="Rainfed Only">Rainfed Only</option>
            </select>
          </div>

          <div className="pt-3 flex items-center justify-end gap-2 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-semibold cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow-xs flex items-center gap-1.5 cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Save Profile</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
