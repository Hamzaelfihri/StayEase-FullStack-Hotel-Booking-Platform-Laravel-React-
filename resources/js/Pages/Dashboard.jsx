import Authenticated from '@/Layouts/Authenticated';
import { Head, Link } from '@inertiajs/inertia-react';

export default function Dashboard({ auth, stats, recent_reservations }) {
  const occupancyRate = stats?.total_rooms > 0
    ? Math.min(Math.round((stats?.total_reservations / stats?.total_rooms) * 100), 100)
    : 0;

  const avgRevenue = stats?.total_reservations > 0
    ? Math.round(stats?.revenue / stats?.total_reservations).toLocaleString('fr-FR')
    : '0';

  return (
    <Authenticated auth={auth}>
      <Head title="Tableau de bord" />

      <div className="min-h-screen bg-slate-50">
        {/* Header élégant et sobre */}
        <header className="bg-slate-900 px-6 py-10 lg:py-12 border-b border-slate-800">
          <div className="mx-auto max-w-7xl">
            <h1 className="text-3xl font-bold tracking-tight text-white lg:text-4xl">
              Tableau de bord
            </h1>
            <p className="mt-2 text-slate-300">
              Bienvenue, {auth?.user?.name} • Aperçu de votre établissement
            </p>
          </div>
        </header>

        <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 -mt-10 pb-16">
          {/* KPI – neutres, focus data */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {[
              { label: 'Chambres totales', value: stats?.total_rooms ?? 0, icon: '🛏️' },
              { label: 'Clients', value: stats?.total_clients ?? 0, icon: '👤' },
              { label: 'Réservations', value: stats?.total_reservations ?? 0, icon: '📅' },
              { label: 'Catégories', value: stats?.total_categories ?? 0, icon: '🏷️' },
              {
                label: 'Revenus totaux',
                value: `${Number(stats?.revenue ?? 0).toLocaleString('fr-FR')} €`,
                icon: '€',
              },
            ].map((item, i) => (
              <div
                key={i}
                className="rounded-2xl bg-white shadow-sm ring-1 ring-slate-200/70 p-6 transition-all hover:shadow-md"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-500">{item.label}</p>
                    <p className="mt-2 text-3xl font-semibold text-slate-900">{item.value}</p>
                  </div>
                  <div className="rounded-lg bg-slate-100 p-3 text-xl opacity-80">
                    {item.icon}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Contenu principal – 2/3 table + 1/3 sidebar */}
          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-3">
            {/* Table réservations – cœur du dashboard */}
            <div className="lg:col-span-2">
              <div className="rounded-2xl bg-white shadow-sm ring-1 ring-slate-200/70 overflow-hidden">
                <div className="border-b border-slate-200 px-6 py-5 flex items-center justify-between">
                  <h2 className="text-xl font-semibold text-slate-900">Réservations récentes</h2>
                  <Link
                    href="/reservations"
                    className="text-sm font-medium text-indigo-600 hover:text-indigo-700 flex items-center gap-1"
                  >
                    Voir toutes <span>→</span>
                  </Link>
                </div>

                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-slate-100">
                    <thead className="bg-slate-50">
                      <tr>
                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">Client</th>
                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">Chambre</th>
                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">Date</th>
                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">Nuits</th>
                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">Pers.</th>
                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">Statut</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {recent_reservations?.length > 0 ? (
                        recent_reservations.map((r) => (
                          <tr key={r.id} className="hover:bg-slate-50 transition-colors">
                            <td className="whitespace-nowrap px-6 py-4 text-sm font-medium text-slate-900">{r.client_name}</td>
                            <td className="whitespace-nowrap px-6 py-4 text-sm text-slate-600">{r.room_name}</td>
                            <td className="whitespace-nowrap px-6 py-4 text-sm text-slate-500">{r.date}</td>
                            <td className="whitespace-nowrap px-6 py-4 text-sm">
                              <span className="inline-flex rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700">
                                {r.no_days} nuits
                              </span>
                            </td>
                            <td className="whitespace-nowrap px-6 py-4 text-sm text-slate-600">{r.no_persons}</td>
                            <td className="whitespace-nowrap px-6 py-4 text-sm">
                              <span className="inline-flex rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-green-700">
                                Confirmée
                              </span>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={6} className="py-16 text-center text-slate-400 italic">
                            Aucune réservation récente
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Colonne droite – compacte */}
            <div className="space-y-8">
              {/* Actions rapides */}
              <div className="rounded-2xl bg-white shadow-sm ring-1 ring-slate-200/70 p-6">
                <h2 className="text-xl font-semibold text-slate-900 mb-5">Actions rapides</h2>
                <div className="space-y-3">
                  <Link
                    href="/reservations/create"
                    className="block rounded-xl bg-indigo-600 px-5 py-3 text-center text-sm font-semibold text-white hover:bg-indigo-700 transition"
                  >
                    + Nouvelle réservation
                  </Link>
                  <Link
                    href="/clients/create"
                    className="block rounded-xl bg-slate-700 px-5 py-3 text-center text-sm font-semibold text-white hover:bg-slate-800 transition"
                  >
                    + Ajouter un client
                  </Link>
                  <Link
                    href="/rooms/create"
                    className="block rounded-xl bg-slate-700 px-5 py-3 text-center text-sm font-semibold text-white hover:bg-slate-800 transition"
                  >
                    + Ajouter une chambre
                  </Link>
                  <Link
                    href="/categories/create"
                    className="block rounded-xl bg-slate-700 px-5 py-3 text-center text-sm font-semibold text-white hover:bg-slate-800 transition"
                  >
                    + Nouvelle catégorie
                  </Link>
                </div>
              </div>

              {/* Stats clés */}
              <div className="rounded-2xl bg-white shadow-sm ring-1 ring-slate-200/70 p-6">
                <h2 className="text-xl font-semibold text-slate-900 mb-6">Performances</h2>
                <div className="space-y-6">
                  <div>
                    <div className="flex justify-between mb-2 text-sm">
                      <span className="text-slate-600">Taux d'occupation</span>
                      <span className="font-bold text-slate-900">{occupancyRate}%</span>
                    </div>
                    <div className="h-2.5 rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className="h-full bg-indigo-600 transition-all duration-500"
                        style={{ width: `${occupancyRate}%` }}
                      />
                    </div>
                  </div>
                  <div className="flex justify-between border-t border-slate-100 pt-4 text-sm">
                    <span className="text-slate-600">Revenu moyen / résa</span>
                    <span className="font-semibold text-slate-900">{avgRevenue} €</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </Authenticated>
  );
}