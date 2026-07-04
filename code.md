<!DOCTYPE html><html class="light" lang="es" style=""><head><meta charset="utf-8"><meta content="width=device-width, initial-scale=1.0" name="viewport"><link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&amp;display=swap" rel="stylesheet"><link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=block" rel="stylesheet"><script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script><script id="tailwind-config">try{

        try {
            tailwind.config = {
                darkMode: "class",
                theme: {
                    extend: {
                        "colors": {
                            "on-primary-container": "#00422b",
                            "inverse-surface": "#2d3131",
                            "on-tertiary-container": "#393939",
                            "secondary": "#5f5e5e",
                            "tertiary-fixed-dim": "#c8c6c5",
                            "on-secondary-fixed-variant": "#474646",
                            "on-primary-fixed": "#6ffbbe",
                            "background": "#f7faf9",
                            "secondary-fixed-dim": "#c8c6c5",
                            "surface-container": "#ebeeed",
                            "on-tertiary-fixed": "#1b1b1c",
                            "tertiary-fixed": "#e5e2e1",
                            "surface-container-highest": "#e0e3e2",
                            "secondary-container": "#e5e2e1",
                            "surface-variant": "#e0e3e2",
                            "primary-fixed": "#6ffbbe",
                            "outline-variant": "#bbcabf",
                            "primary-container": "#10b981",
                            "surface-bright": "#f7faf9",
                            "tertiary": "#5f5e5e",
                            "surface-container-lowest": "#ffffff",
                            "on-secondary": "#ffffff",
                            "surface": "#f7faf9",
                            "on-surface-variant": "#3c4a42",
                            "secondary-fixed": "#e5e2e1",
                            "surface-tint": "#006c49",
                            "error": "#ba1a1a",
                            "on-error": "#ffffff",
                            "on-secondary-container": "#656464",
                            "error-container": "#ffdad6",
                            "surface-container-high": "#e6e9e8",
                            "on-primary": "#ffffff",
                            "on-tertiary": "#ffffff",
                            "on-primary-fixed-variant": "#005236",
                            "surface-dim": "#d7dbda",
                            "primary-fixed-dim": "#4edea3",
                            "on-error-container": "#93000a",
                            "on-secondary-fixed": "#1c1b1b",
                            "primary": "#006c49",
                            "on-tertiary-fixed-variant": "#474746",
                            "inverse-primary": "#4edea3",
                            "on-background": "#181c1c",
                            "on-surface": "#181c1c",
                            "tertiary-container": "#a4a2a2",
                            "outline": "#6c7a71",
                            "surface-container-low": "#f1f4f3",
                            "inverse-on-surface": "#eef1f0"
                        },
                        "borderRadius": {
                            "DEFAULT": "0.125rem",
                            "lg": "0.25rem",
                            "xl": "0.5rem",
                            "full": "0.75rem"
                        },
                        "spacing": {
                            "gutter": "16px",
                            "container-padding": "24px",
                            "unit": "4px",
                            "component-gap-sm": "8px",
                            "component-gap-md": "12px"
                        },
                        "fontFamily": {
                            "body-md": ["Inter"],
                            "label-md": ["Inter"],
                            "label-bold": ["Inter"],
                            "headline-lg": ["Inter"],
                            "body-sm": ["Inter"],
                            "mono-data": ["Inter"],
                            "headline-md": ["Inter"]
                        },
                        "fontSize": {
                            "body-md": ["14px", {"lineHeight": "20px", "fontWeight": "400"}],
                            "label-md": ["12px", {"lineHeight": "16px", "fontWeight": "500"}],
                            "label-bold": ["12px", {"lineHeight": "16px", "letterSpacing": "0.05em", "fontWeight": "600"}],
                            "headline-lg": ["24px", {"lineHeight": "32px", "letterSpacing": "-0.02em", "fontWeight": "600"}],
                            "body-sm": ["13px", {"lineHeight": "18px", "fontWeight": "400"}],
                            "mono-data": ["13px", {"lineHeight": "18px", "letterSpacing": "-0.01em", "fontWeight": "500"}],
                            "headline-md": ["18px", {"lineHeight": "24px", "letterSpacing": "-0.01em", "fontWeight": "600"}]
                        }
                    },
                },
            }
        } catch (_e) {}
    }catch(_e){}</script></head><body class="bg-background text-on-background font-body-md text-body-md overflow-hidden h-screen flex flex-col">

<!-- Top Navigation Bar -->
<header class="fixed top-0 w-full z-50 flex justify-between items-center px-container-padding h-16 bg-inverse-surface border-b border-outline-variant">
<div class="flex items-center gap-component-gap-md">
<span class="font-headline-md text-headline-md font-bold text-primary-fixed">Smartpack</span>
<nav class="ml-8 flex gap-6">

</nav>
</div>
<div class="flex items-center gap-component-gap-md">

<button class="px-4 py-2 border border-outline-variant text-tertiary-fixed-dim font-label-bold rounded-lg hover:bg-on-secondary-fixed-variant transition-colors">Export</button>

<div class="flex gap-2 ml-4">
<span class="material-symbols-outlined text-primary-fixed cursor-pointer p-2 rounded-full hover:bg-on-secondary-fixed-variant transition-colors" data-icon="notifications" data-original-icon="notifications">notifications</span>
<span class="material-symbols-outlined text-primary-fixed cursor-pointer p-2 rounded-full hover:bg-on-secondary-fixed-variant transition-colors" data-icon="settings">settings</span>
</div>
<div class="w-8 h-8 rounded-full overflow-hidden bg-surface-container-highest border border-outline-variant ml-2">
<img class="w-full h-full object-cover" alt="User Profile" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD5lnw0gCQnxaHhuxDychjSfcc5Fs0x9Y_uLVdHxN7WQLZGPg3S_2K-1WD-kGWgSxnUy19F7Ls4THDy6hjXN9YEGvx6CxnDQglmYI8ziq3vkdwmzx7AQNuxP7MMBy1UX-DFuBy4DSC6EEpw7HdyBrTLAK1TjF1yHJzmfDsAKCzlDQyxYQTzVIaLrPlBFaUw9dhF76K960B51dD9MqGZvARmWwveIGkgwp6M7-cTzG0Nm9DeVnSHb6e0l4SpxsR6lk_7Dqlg62xC9GE">
</div>
</div>
</header>
<!-- Sidebar Navigation -->
<aside class="fixed left-0 top-16 h-[calc(100vh-64px)] w-64 flex flex-col p-component-gap-md bg-surface-container-lowest border-r border-outline-variant z-40">
<div class="mb-6 px-2">
<div class="font-headline-lg text-headline-lg text-on-surface font-bold">Control Center</div>

</div>
<div class="flex flex-col gap-1 flex-grow">
<div class="flex items-center gap-3 px-3 py-2.5 bg-primary-container text-on-primary-container font-label-bold rounded-lg cursor-pointer">
<span class="material-symbols-outlined" data-icon="dashboard">dashboard</span>
<span class="">Dashboard</span>
</div>
<div class="flex items-center gap-3 px-3 py-2.5 text-on-surface-variant hover:bg-surface-container-high rounded-lg cursor-pointer transition-all">
<span class="material-symbols-outlined" data-icon="groups">groups</span>
<span class="">Technicians</span>
</div>
<div class="flex items-center gap-3 px-3 py-2.5 text-on-surface-variant hover:bg-surface-container-high rounded-lg cursor-pointer transition-all">
<span class="material-symbols-outlined" data-icon="assignment">assignment</span>
<span class="">Work Orders</span>
</div>
<div class="flex items-center gap-3 px-3 py-2.5 text-on-surface-variant hover:bg-surface-container-high rounded-lg cursor-pointer transition-all">
<span class="material-symbols-outlined" data-icon="verified">verified</span>
<span class="">Compliance</span>
</div>
<div class="flex items-center gap-3 px-3 py-2.5 text-on-surface-variant hover:bg-surface-container-high rounded-lg cursor-pointer transition-all">
<span class="material-symbols-outlined" data-icon="map">map</span>
<span class="">Map View</span>
</div>
</div>
<button class="mt-4 px-4 py-3 bg-primary text-white font-label-bold rounded-lg flex items-center justify-center gap-2 hover:opacity-90 shadow-sm transition-all active:scale-95">
<span class="material-symbols-outlined" data-icon="add">add</span>
            New Dispatch
        </button>
<div class="mt-6 border-t border-outline-variant pt-4 flex flex-col gap-1">
<div class="flex items-center gap-3 px-3 py-2 text-on-surface-variant hover:bg-surface-container-high rounded-lg cursor-pointer transition-all font-body-sm text-body-sm">
<span class="material-symbols-outlined" data-icon="help">help</span>
<span class="">Help</span>
</div>
<div class="flex items-center gap-3 px-3 py-2 text-on-surface-variant hover:bg-surface-container-high rounded-lg cursor-pointer transition-all font-body-sm text-body-sm">
<span class="material-symbols-outlined" data-icon="history">history</span>
<span class="">Logs</span>
</div>
</div>
</aside>
<!-- Main Content Area -->
<main class="ml-64 mt-16 flex-grow flex flex-col overflow-hidden bg-background p-6 space-y-4">
<!-- KPI Cards Top -->
<section class="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-6 gap-4">
<div class="bg-surface-container-lowest p-3 rounded-xl border border-outline-variant">
<div class="text-on-surface-variant font-label-bold mb-1 text-[11px] uppercase">Técnicos Disp.</div>
<div class="text-headline-md font-bold text-primary">12/15</div>
</div>
<div class="bg-surface-container-lowest p-3 rounded-xl border border-outline-variant">
<div class="text-on-surface-variant font-label-bold mb-1 text-[11px] uppercase">HH Disponibles</div>
<div class="text-headline-md font-bold text-primary">480h</div>
</div>
<div class="bg-surface-container-lowest p-3 rounded-xl border border-outline-variant">
<div class="text-on-surface-variant font-label-bold mb-1 text-[11px] uppercase">OTs Asignadas</div>
<div class="text-headline-md font-bold text-on-surface">142</div>
</div>
<div class="bg-surface-container-lowest p-3 rounded-xl border border-outline-variant">
<div class="text-on-surface-variant font-label-bold mb-1 text-[11px] uppercase">OTs Pendientes</div>
<div class="text-headline-md font-bold text-error">14</div>
</div>
<div class="bg-surface-container-lowest p-3 rounded-xl border border-outline-variant">
<div class="text-on-surface-variant font-label-bold mb-1 text-[11px] uppercase">Capacidad</div>
<div class="text-headline-md font-bold text-on-surface">94%</div>
</div>
<div class="bg-surface-container-lowest p-3 rounded-xl border border-outline-variant">
<div class="text-on-surface-variant font-label-bold mb-1 text-[11px] uppercase">En Tránsito</div>
<div class="text-headline-md font-bold text-on-surface">3</div>
</div>
</section>
<!-- Programación Semanal Table (Maximize height) -->
<section class="bg-surface-container-lowest rounded-xl border border-outline-variant overflow-hidden shadow-sm flex-grow flex flex-col min-h-0">
<div class="px-6 py-3 border-b border-outline-variant flex justify-between items-center bg-surface-container-low shrink-0">
<h2 class="font-headline-md text-on-surface">Programación Semanal</h2>
<div class="flex items-center gap-4">
<!-- Integrated Legend -->

<div class="flex gap-2">
<button class="p-1 hover:bg-surface-container-high rounded transition-colors">
<span class="material-symbols-outlined text-on-surface-variant" data-icon="chevron_left">chevron_left</span>
</button>
<span class="font-label-bold text-on-surface py-1">20 Mayo - 26 Mayo</span>
<button class="p-1 hover:bg-surface-container-high rounded transition-colors">
<span class="material-symbols-outlined text-on-surface-variant" data-icon="chevron_right">chevron_right</span>
</button>
</div>
</div>
</div>
<div class="overflow-auto flex-grow">
<table class="w-full text-left border-collapse table-fixed">
<thead class="sticky top-0 z-10">
<tr class="bg-surface-container border-b border-outline-variant">
<th class="p-3 font-label-bold text-on-surface-variant w-40 bg-surface-container">Técnico</th>
<th class="p-3 font-label-bold text-on-surface-variant text-center">Lun 20</th>
<th class="p-3 font-label-bold text-on-surface-variant text-center">Mar 21</th>
<th class="p-3 font-label-bold text-on-surface-variant text-center">Mié 22</th>
<th class="p-3 font-label-bold text-on-surface-variant text-center">Jue 23</th>
<th class="p-3 font-label-bold text-on-surface-variant text-center">Vie 24</th>
<th class="p-3 font-label-bold text-on-surface-variant text-center">Sáb 25</th>
<th class="p-3 font-label-bold text-on-surface-variant text-center">Dom 26</th>
</tr>
</thead>
<tbody class="divide-y divide-outline-variant">
<!-- Tech 1 -->
<tr>
<td class="p-3 flex items-center gap-2">
<div class="w-6 h-6 rounded-full bg-primary-container flex items-center justify-center text-[10px] font-bold text-white shrink-0">AS</div>
<span class="text-body-sm font-medium truncate">A. Sanchez</span>
</td>
<td class="p-1"><div class="bg-green-500 text-white text-[10px] p-1 rounded text-center font-bold">PDM&nbsp;</div></td>
<td class="p-1"><div class="bg-green-500 text-white text-[10px] p-1 rounded text-center font-bold">PDM</div></td>
<td class="p-1"><div class="bg-blue-500 text-white text-[10px] p-1 rounded text-center font-bold">PEM</div></td>
<td class="p-1"><div class="bg-blue-500 text-white text-[10px] p-1 rounded text-center font-bold">PEM</div></td>
<td class="p-1"><div class="bg-gray-400 text-white text-[10px] p-1 rounded text-center font-bold">OF</div></td>
<td class="p-1"><div class="bg-gray-200 text-gray-500 text-[10px] p-1 rounded text-center font-bold">-</div></td>
<td class="p-1"><div class="bg-gray-200 text-gray-500 text-[10px] p-1 rounded text-center font-bold">-</div></td>
</tr>
<!-- Tech 2 -->
<tr>
<td class="p-3 flex items-center gap-2">
<div class="w-6 h-6 rounded-full bg-secondary-container flex items-center justify-center text-[10px] font-bold text-on-secondary-container shrink-0">MR</div>
<span class="text-body-sm font-medium truncate">M. Rodriguez</span>
</td>
<td class="p-1"><div class="bg-purple-600 text-white text-[10px] p-1 rounded text-center font-bold">INST</div></td>
<td class="p-1"><div class="bg-purple-600 text-white text-[10px] p-1 rounded text-center font-bold">INST</div></td>
<td class="p-1"><div class="bg-purple-600 text-white text-[10px] p-1 rounded text-center font-bold">INST</div></td>
<td class="p-1"><div class="bg-orange-500 text-white text-[10px] p-1 rounded text-center font-bold">PDC</div></td>
<td class="p-1"><div class="bg-orange-500 text-white text-[10px] p-1 rounded text-center font-bold">PDC</div></td>
<td class="p-1"><div class="bg-gray-200 text-gray-500 text-[10px] p-1 rounded text-center font-bold">-</div></td>
<td class="p-1"><div class="bg-gray-200 text-gray-500 text-[10px] p-1 rounded text-center font-bold">-</div></td>
</tr>
<!-- Tech 3 -->
<tr>
<td class="p-3 flex items-center gap-2">
<div class="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center text-[10px] font-bold text-blue-800 shrink-0">JL</div>
<span class="text-body-sm font-medium truncate">J. Lopez</span>
</td>
<td class="p-1"><div class="bg-red-600 text-white text-[10px] p-1 rounded text-center font-bold">PRU</div></td>
<td class="p-1"><div class="bg-red-600 text-white text-[10px] p-1 rounded text-center font-bold">PRU</div></td>
<td class="p-1"><div class="bg-yellow-500 text-white text-[10px] p-1 rounded text-center font-bold">CAP</div></td>
<td class="p-1"><div class="bg-yellow-500 text-white text-[10px] p-1 rounded text-center font-bold">CAP</div></td>
<td class="p-1"><div class="bg-blue-400 text-white flex items-center justify-center gap-1 text-[10px] p-1 rounded text-center font-bold"><span class="material-symbols-outlined text-[12px]" data-icon="flight">flight</span></div></td>
<td class="p-1"><div class="bg-gray-200 text-gray-500 text-[10px] p-1 rounded text-center font-bold">-</div></td>
<td class="p-1"><div class="bg-gray-200 text-gray-500 text-[10px] p-1 rounded text-center font-bold">-</div></td>
</tr>
<!-- Tech 4 -->
<tr>
<td class="p-3 flex items-center gap-2">
<div class="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center text-[10px] font-bold text-green-800 shrink-0">CG</div>
<span class="text-body-sm font-medium truncate">C. Gomez</span>
</td>
<td class="p-1"><div class="bg-green-500 text-white text-[10px] p-1 rounded text-center font-bold">PDM</div></td>
<td class="p-1"><div class="bg-green-500 text-white text-[10px] p-1 rounded text-center font-bold">PDM</div></td>
<td class="p-1"><div class="bg-green-500 text-white text-[10px] p-1 rounded text-center font-bold">PDM</div></td>
<td class="p-1"><div class="bg-green-500 text-white text-[10px] p-1 rounded text-center font-bold">PDM</div></td>
<td class="p-1"><div class="bg-green-500 text-white text-[10px] p-1 rounded text-center font-bold">PDM</div></td>
<td class="p-1"><div class="bg-gray-200 text-gray-500 text-[10px] p-1 rounded text-center font-bold">-</div></td>
<td class="p-1"><div class="bg-gray-200 text-gray-500 text-[10px] p-1 rounded text-center font-bold">-</div></td>
</tr>
<!-- Tech 5 -->
<tr>
<td class="p-3 flex items-center gap-2">
<div class="w-6 h-6 rounded-full bg-purple-100 flex items-center justify-center text-[10px] font-bold text-purple-800 shrink-0">DR</div>
<span class="text-body-sm font-medium truncate">D. Ramirez</span>
</td>
<td class="p-1"><div class="bg-gray-700 text-white text-[10px] p-1 rounded text-center font-bold">DISP</div></td>
<td class="p-1"><div class="bg-blue-500 text-white text-[10px] p-1 rounded text-center font-bold">PEM</div></td>
<td class="p-1"><div class="bg-blue-500 text-white text-[10px] p-1 rounded text-center font-bold">PEM</div></td>
<td class="p-1"><div class="bg-blue-500 text-white text-[10px] p-1 rounded text-center font-bold">PEM</div></td>
<td class="p-1"><div class="bg-blue-500 text-white text-[10px] p-1 rounded text-center font-bold">PEM</div></td>
<td class="p-1"><div class="bg-gray-200 text-gray-500 text-[10px] p-1 rounded text-center font-bold">-</div></td>
<td class="p-1"><div class="bg-gray-200 text-gray-500 text-[10px] p-1 rounded text-center font-bold">-</div></td>
</tr>
<!-- Tech 6 -->
<tr>
<td class="p-3 flex items-center gap-2">
<div class="w-6 h-6 rounded-full bg-orange-100 flex items-center justify-center text-[10px] font-bold text-orange-800 shrink-0">FT</div>
<span class="text-body-sm font-medium truncate">F. Torres</span>
</td>
<td class="p-1"><div class="bg-orange-500 text-white text-[10px] p-1 rounded text-center font-bold">PDC</div></td>
<td class="p-1"><div class="bg-orange-500 text-white text-[10px] p-1 rounded text-center font-bold">PDC</div></td>
<td class="p-1"><div class="bg-orange-500 text-white text-[10px] p-1 rounded text-center font-bold">PDC</div></td>
<td class="p-1"><div class="bg-orange-500 text-white text-[10px] p-1 rounded text-center font-bold">PDC</div></td>
<td class="p-1"><div class="bg-orange-500 text-white text-[10px] p-1 rounded text-center font-bold">PDC</div></td>
<td class="p-1"><div class="bg-gray-200 text-gray-500 text-[10px] p-1 rounded text-center font-bold">-</div></td>
<td class="p-1"><div class="bg-gray-200 text-gray-500 text-[10px] p-1 rounded text-center font-bold">-</div></td>
</tr>
<!-- Tech 7 -->
<tr>
<td class="p-3 flex items-center gap-2">
<div class="w-6 h-6 rounded-full bg-red-100 flex items-center justify-center text-[10px] font-bold text-red-800 shrink-0">RV</div>
<span class="text-body-sm font-medium truncate">R. Vargas</span>
</td>
<td class="p-1"><div class="bg-gray-400 text-white text-[10px] p-1 rounded text-center font-bold">OF</div></td>
<td class="p-1"><div class="bg-purple-600 text-white text-[10px] p-1 rounded text-center font-bold">INST</div></td>
<td class="p-1"><div class="bg-purple-600 text-white text-[10px] p-1 rounded text-center font-bold">INST</div></td>
<td class="p-1"><div class="bg-purple-600 text-white text-[10px] p-1 rounded text-center font-bold">INST</div></td>
<td class="p-1"><div class="bg-purple-600 text-white text-[10px] p-1 rounded text-center font-bold">INST</div></td>
<td class="p-1"><div class="bg-gray-200 text-gray-500 text-[10px] p-1 rounded text-center font-bold">-</div></td>
<td class="p-1"><div class="bg-gray-200 text-gray-500 text-[10px] p-1 rounded text-center font-bold">-</div></td>
</tr>
<!-- Tech 8 -->
<tr>
<td class="p-3 flex items-center gap-2">
<div class="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center text-[10px] font-bold text-gray-600 shrink-0">LH</div>
<span class="text-body-sm font-medium truncate">L. Herrera</span>
</td>
<td class="p-1"><div class="bg-green-500 text-white text-[10px] p-1 rounded text-center font-bold">PDM</div></td>
<td class="p-1"><div class="bg-green-500 text-white text-[10px] p-1 rounded text-center font-bold">PDM</div></td>
<td class="p-1"><div class="bg-gray-700 text-white text-[10px] p-1 rounded text-center font-bold">DISP</div></td>
<td class="p-1"><div class="bg-gray-700 text-white text-[10px] p-1 rounded text-center font-bold">DISP</div></td>
<td class="p-1"><div class="bg-gray-700 text-white text-[10px] p-1 rounded text-center font-bold">DISP</div></td>
<td class="p-1"><div class="bg-gray-200 text-gray-500 text-[10px] p-1 rounded text-center font-bold">-</div></td>
<td class="p-1"><div class="bg-gray-200 text-gray-500 text-[10px] p-1 rounded text-center font-bold">-</div></td>
</tr>
</tbody>
</table>
</div>
</section>
<!-- Consolidated Analytics Footer Row -->
<section class="bg-surface-container-lowest px-6 py-2 rounded-xl border border-outline-variant shadow-sm shrink-0 flex items-center justify-center gap-6">
<div class="flex items-center gap-1"><div class="w-3 h-3 bg-green-500 rounded-sm"></div><span class="text-[10px] font-bold text-on-surface-variant">Plan de Mantenimiento&nbsp;</span></div>
<div class="flex items-center gap-1"><div class="w-3 h-3 bg-blue-500 rounded-sm"></div><span class="text-[10px] font-bold text-on-surface-variant">Puesta en Marcha</span></div>
<div class="flex items-center gap-1"><div class="w-3 h-3 bg-purple-600 rounded-sm"></div><span class="text-[10px] font-bold text-on-surface-variant">Instalaciones</span></div>
<div class="flex items-center gap-1"><div class="w-3 h-3 bg-orange-500 rounded-sm"></div><span class="text-[10px] font-bold text-on-surface-variant">Plan de Continuidad&nbsp;</span></div>
<div class="flex items-center gap-1"><div class="w-3 h-3 bg-red-600 rounded-sm"></div><span class="text-[10px] font-bold text-on-surface-variant">Pruebas&nbsp;</span></div>
<div class="flex items-center gap-1"><div class="w-3 h-3 bg-yellow-500 rounded-sm"></div><span class="text-[10px] font-bold text-on-surface-variant">Capacitación&nbsp;</span></div>
<div class="flex items-center gap-1"><div class="w-3 h-3 bg-gray-400 rounded-sm"></div><span class="text-[10px] font-bold text-on-surface-variant">Fuera de Oficina</span></div>
<div class="flex items-center gap-1"><div class="w-3 h-3 bg-gray-700 rounded-sm"></div><span class="text-[10px] font-bold text-on-surface-variant">Disponible&nbsp;</span></div>
</section><section class="bg-surface-container-lowest p-4 rounded-xl border border-outline-variant shadow-sm shrink-0">
<div class="flex flex-col lg:flex-row items-stretch gap-6">
<!-- 2/3: High-Density KPIs -->
<div class="lg:w-2/3 flex items-center justify-between gap-2 border-r border-outline-variant pr-6">
<!-- Gauge 1 -->
<div class="flex items-center gap-2">
<div class="relative w-12 h-12 flex items-center justify-center">
<svg class="w-full h-full transform -rotate-90">
<circle cx="24" cy="24" r="20" stroke="currentColor" stroke-width="4" fill="transparent" class="text-surface-container-highest"></circle>
<circle cx="24" cy="24" r="20" stroke="currentColor" stroke-width="4" fill="transparent" stroke-dasharray="125.6" stroke-dashoffset="11.3" class="text-primary"></circle>
</svg>
<span class="absolute text-[11px] font-bold text-on-surface">91%</span>
</div>
<div class="flex flex-col">
<span class="text-[9px] font-label-bold text-on-surface-variant uppercase leading-none">Utilización</span>
<span class="text-[9px] font-label-bold text-on-surface-variant uppercase leading-none mt-1 text-primary">Técnicos</span>
</div>
</div>
<!-- Gauge 2 -->
<div class="flex items-center gap-2">
<div class="relative w-12 h-12 flex items-center justify-center">
<svg class="w-full h-full transform -rotate-90">
<circle cx="24" cy="24" r="20" stroke="currentColor" stroke-width="4" fill="transparent" class="text-surface-container-highest"></circle>
<circle cx="24" cy="24" r="20" stroke="currentColor" stroke-width="4" fill="transparent" stroke-dasharray="125.6" stroke-dashoffset="10" class="text-primary-container"></circle>
</svg>
<span class="absolute text-[11px] font-bold text-on-surface">92%</span>
</div>
<div class="flex flex-col">
<span class="text-[9px] font-label-bold text-on-surface-variant uppercase leading-none">Cumplimiento</span>
<span class="text-[9px] font-label-bold text-on-surface-variant uppercase leading-none mt-1 text-primary-container">SLA</span>
</div>
</div>
<!-- Stat 3 -->
<div class="flex flex-col items-center">
<div class="text-headline-md font-bold text-on-surface">156</div>
<span class="text-[9px] font-label-bold text-on-surface-variant uppercase leading-none mt-1">OT Finalizadas</span>
</div>
<!-- Stat 4 -->
<div class="flex flex-col items-center">
<div class="text-headline-md font-bold text-error">13%</div>
<span class="text-[9px] font-label-bold text-on-surface-variant uppercase leading-none mt-1">HH Extra</span>
</div>
<!-- Gauge 5 -->
<div class="flex items-center gap-2">
<div class="relative w-12 h-12 flex items-center justify-center">
<svg class="w-full h-full transform -rotate-90">
<circle cx="24" cy="24" r="20" stroke="currentColor" stroke-width="4" fill="transparent" class="text-surface-container-highest"></circle>
<circle cx="24" cy="24" r="20" stroke="currentColor" stroke-width="4" fill="transparent" stroke-dasharray="125.6" stroke-dashoffset="27.6" class="text-orange-500"></circle>
</svg>
<span class="absolute text-[11px] font-bold text-on-surface">78%</span>
</div>
<div class="flex flex-col">
<span class="text-[9px] font-label-bold text-on-surface-variant uppercase leading-none">Cumplimiento</span>
<span class="text-[9px] font-label-bold text-on-surface-variant uppercase leading-none mt-1 text-orange-500">Informes</span>
</div>
</div>
<!-- Stat 6 -->
<div class="flex flex-col items-center">
<div class="flex items-center gap-0.5">
<span class="text-headline-md font-bold text-on-surface">4.6</span>
<span class="material-symbols-outlined text-yellow-500 fill-1 text-[16px]" data-icon="star">star</span>
</div>
<span class="text-[9px] font-label-bold text-on-surface-variant uppercase leading-none mt-1">Satisfacción</span>
</div>
</div>
<!-- 1/3: Compact Distribution Bar -->
<div class="lg:w-1/3 flex flex-col justify-center">
<div class="flex justify-between items-center mb-2">
<span class="text-[10px] font-label-bold text-on-surface-variant uppercase">Tipo de Servicio (Mes)</span>
<div class="flex gap-2">
<span class="text-[9px] text-green-600 font-bold">45% MNT</span>
<span class="text-[9px] text-purple-600 font-bold">25% PRJ</span>
</div>
</div>
<div class="w-full h-5 flex rounded-sm overflow-hidden border border-outline-variant">
<div class="bg-green-500 h-full w-[45%]" title="Mantenimiento 45%"></div>
<div class="bg-purple-600 h-full w-[25%]" title="Proyectos 25%"></div>
<div class="bg-blue-500 h-full w-[15%]" title="Puesta en Marcha 15%"></div>
<div class="bg-orange-500 h-full w-[10%]" title="Emergencias 10%"></div>
<div class="bg-gray-400 h-full w-[5%]" title="Otros 5%"></div>
</div>
<div class="mt-1 flex flex-wrap gap-x-2 gap-y-0 text-[8px] text-on-surface-variant font-medium">
<span class="flex items-center gap-0.5"><div class="w-1.5 h-1.5 bg-green-500 rounded-full"></div> Mantenimiento</span>
<span class="flex items-center gap-0.5"><div class="w-1.5 h-1.5 bg-purple-600 rounded-full"></div> Proyectos</span>
<span class="flex items-center gap-0.5"><div class="w-1.5 h-1.5 bg-blue-500 rounded-full"></div> PEM</span>
<span class="flex items-center gap-0.5"><div class="w-1.5 h-1.5 bg-orange-500 rounded-full"></div> Emergencias</span>
</div>
</div>
</div>
</section>
</main>
</body></html>
