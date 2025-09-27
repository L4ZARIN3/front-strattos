import { create } from 'zustand';
import type { Application } from '../types';
import { applicationService } from '../services/applicationService';
import { generateKey } from '../utils';

interface IntegrationStore {
  applications: Application[];
  selectedApp: Application | null;
  isLoading: boolean;
  
  fetchApplications: () => Promise<void>;
  createApplication: (data: { name: string; webhookUrl: string; webhookEvents: string[]; tokenPermissions: string[] }) => Promise<void>;
  selectApplication: (app: Application | null) => void;
  regenerateKeys: (appId: string, otp: string) => Promise<void>;
  updatePermissions: (appId: string, permissions: string[], otp: string) => Promise<void>;
  updateWebhook: (appId: string, webhookUrl: string, webhookEvents: string[], otp: string) => Promise<void>;
  updateWhitelist: (appId: string, ips: string[], otp: string) => Promise<void>;
  setLoading: (loading: boolean) => void;
}

export const useIntegrationStore = create<IntegrationStore>((set, get) => ({
  applications: [],
  selectedApp: null,
  isLoading: false,

  fetchApplications: async () => {
    set({ isLoading: true });
    try {
      const applications = await applicationService.fetchApplications();
      set({ applications, isLoading: false });
    } catch (error) {
      set({ isLoading: false });
      throw error;
    }
  },

  createApplication: async (data) => {
    set({ isLoading: true });
    try {
      const newApp = await applicationService.createApplication(data);
      const currentApps = get().applications;
      set({ 
        applications: [...currentApps, newApp],
        selectedApp: newApp,
        isLoading: false 
      });
    } catch (error) {
      set({ isLoading: false });
      throw error;
    }
  },

  selectApplication: (app) => {
    set({ selectedApp: app });
  },

  regenerateKeys: async (appId, otp) => {
    set({ isLoading: true });
    try {
      const newKeys = await applicationService.regenerateKeys(appId, otp);
      
      const apps = get().applications;
      const updatedApps = apps.map(app => 
        app.id === appId 
          ? { 
              ...app, 
              publicKey: newKeys.publicKey,
              secretKey: newKeys.secretKey
            }
          : app
      );

      const selectedApp = get().selectedApp;
      const updatedSelectedApp = updatedApps.find(app => app.id === appId) || null;

      set({ 
        applications: updatedApps,
        selectedApp: selectedApp?.id === appId ? updatedSelectedApp : selectedApp,
        isLoading: false 
      });
    } catch (error) {
      set({ isLoading: false });
      throw error;
    }
  },

  updatePermissions: async (appId, permissions, otp) => {
    set({ isLoading: true });
    try {
      await applicationService.updatePermissions(appId, permissions, otp);
      
      const apps = get().applications;
      const updatedApps = apps.map(app => 
        app.id === appId 
          ? { ...app, tokenPermissions: permissions }
          : app
      );

      const selectedApp = get().selectedApp;
      const updatedSelectedApp = updatedApps.find(app => app.id === appId) || null;

      set({ 
        applications: updatedApps,
        selectedApp: selectedApp?.id === appId ? updatedSelectedApp : selectedApp,
        isLoading: false 
      });
    } catch (error) {
      set({ isLoading: false });
      throw error;
    }
  },

  updateWebhook: async (appId, webhookUrl, webhookEvents, otp) => {
    set({ isLoading: true });
    try {
      await applicationService.updateWebhook(appId, webhookUrl, webhookEvents, otp);
      
      const apps = get().applications;
      const updatedApps = apps.map(app => 
        app.id === appId 
          ? { ...app, webhookUrl, webhookEvents }
          : app
      );

      const selectedApp = get().selectedApp;
      const updatedSelectedApp = updatedApps.find(app => app.id === appId) || null;

      set({ 
        applications: updatedApps,
        selectedApp: selectedApp?.id === appId ? updatedSelectedApp : selectedApp,
        isLoading: false 
      });
    } catch (error) {
      set({ isLoading: false });
      throw error;
    }
  },

  updateWhitelist: async (appId, ips, otp) => {
    set({ isLoading: true });
    try {
      await applicationService.updateWhitelist(appId, ips, otp);
      
      const apps = get().applications;
      const updatedApps = apps.map(app => 
        app.id === appId 
          ? { ...app, whitelistedIps: ips }
          : app
      );

      const selectedApp = get().selectedApp;
      const updatedSelectedApp = updatedApps.find(app => app.id === appId) || null;

      set({ 
        applications: updatedApps,
        selectedApp: selectedApp?.id === appId ? updatedSelectedApp : selectedApp,
        isLoading: false 
      });
    } catch (error) {
      set({ isLoading: false });
      throw error;
    }
  },

  setLoading: (loading) => {
    set({ isLoading: loading });
  },
}));