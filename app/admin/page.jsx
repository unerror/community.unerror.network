'use client';

import React from 'react';
import AdminShell from './_components/AdminShell';
import {
  DashboardView, AuditView, ModQueueView, RulesView,
} from './_views/overview';
import {
  UsersView, RolesView, BansView,
} from './_views/people';
import {
  BoardsAdminView, ThreadsAdminView, RoomsAdminView,
  GroupsAdminView, AnnouncementsView, FederationView,
} from './_views/content';
import {
  SettingsView, BillingView, APITokensView, BackupsView,
} from './_views/ops';

function AdminRouter({ view, setView }) {
  switch (view) {
    case 'dashboard':     return <DashboardView setView={setView} />;
    case 'audit':         return <AuditView />;
    case 'users':         return <UsersView />;
    case 'roles':         return <RolesView />;
    case 'bans':          return <BansView />;
    case 'boards':        return <BoardsAdminView />;
    case 'threads':       return <ThreadsAdminView />;
    case 'rooms':         return <RoomsAdminView />;
    case 'groups':        return <GroupsAdminView />;
    case 'announcements': return <AnnouncementsView />;
    case 'modqueue':      return <ModQueueView />;
    case 'rules':         return <RulesView />;
    case 'federation':    return <FederationView />;
    case 'settings':      return <SettingsView />;
    case 'billing':       return <BillingView />;
    case 'api':           return <APITokensView />;
    case 'backups':       return <BackupsView />;
    default:              return <DashboardView setView={setView} />;
  }
}

export default function AdminPage() {
  const [view, setView] = React.useState('dashboard');
  const [theme, setTheme] = React.useState('modern');

  React.useEffect(() => {
    const prev = document.documentElement.getAttribute('data-theme');
    document.documentElement.setAttribute('data-theme', theme);
    return () => {
      if (prev) document.documentElement.setAttribute('data-theme', prev);
    };
  }, [theme]);

  return (
    <AdminShell view={view} setView={setView} theme={theme} setTheme={setTheme}>
      <AdminRouter view={view} setView={setView} />
    </AdminShell>
  );
}
