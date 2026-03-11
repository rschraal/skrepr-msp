import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import {
  Building2,
  Laptop,
  Network,
  Shield,
  Users,
  Phone,
  Target,
  BarChart3,
  Server,
  Database,
  HardDrive,
  Workflow
} from "lucide-react";

// =====================================================
// ICONS
// =====================================================

const stepIcons = {
  organisatie: Building2,
  itbeheer: Workflow,
  identity: Users,
  devices: Laptop,
  servers: Server,
  netwerk: Network,
  security: Shield,
  backups: HardDrive,
  apps: Database,
  voip: Phone,
  strategie: Target,
  analyse: BarChart3,
  documentatie: Database
};

// =====================================================
// QUESTION LIBRARY (±120 vragen)
// =====================================================

const questionLibrary = {
  organisatie: [
    { id: "companyName", label: "Bedrijfsnaam", type: "text" },
    { id: "industry", label: "Branche", type: "text" },
    { id: "employees", label: "Aantal medewerkers", type: "number" },
    { id: "locations", label: "Aantal locaties", type: "number" },
    { id: "growth", label: "Verwachte groei komende 3 jaar", type: "select", options: ["Stabiel", "Groei", "Sterke groei"] },
    { id: "remoteWork", label: "Wordt er remote gewerkt", type: "select", options: ["Ja", "Gedeeltelijk", "Nee"] },
    { id: "itBudget", label: "Indicatie IT budget", type: "select", options: ["<50k", "50k-150k", "150k+"] },
    { id: "itStaff", label: "Aantal interne IT medewerkers", type: "number" },
    { id: "compliance", label: "Compliance verplichtingen", type: "select", options: ["Ja", "Nee"] },
    { id: "outsourcing", label: "Is IT uitbesteed", type: "select", options: ["Ja", "Nee"] }
  ],

  itbeheer: [
    { id: "currentIT", label: "Wie beheert IT", type: "select", options: ["Intern", "Extern", "Hybride"] },
    { id: "documentation", label: "IT documentatie aanwezig", type: "select", options: ["Ja", "Nee"] },
    { id: "ticketing", label: "Ticketing systeem", type: "select", options: ["Ja", "Nee"] },
    { id: "monitoring", label: "Monitoring tooling", type: "select", options: ["Ja", "Nee"] },
    { id: "sla", label: "SLA afspraken aanwezig", type: "select", options: ["Ja", "Nee"] },
    { id: "patching", label: "Automatische patching", type: "select", options: ["Ja", "Nee"] },
    { id: "assetManagement", label: "Asset management aanwezig", type: "select", options: ["Ja", "Nee"] },
    { id: "lifecycle", label: "Lifecycle management", type: "select", options: ["Ja", "Nee"] },
    { id: "changeManagement", label: "Change management proces", type: "select", options: ["Ja", "Nee"] },
    { id: "automation", label: "Automatisering in IT beheer", type: "select", options: ["Ja", "Nee"] }
  ],

  identity: [
    { id: "mfa", label: "Is MFA actief", type: "select", options: ["Ja volledig", "Gedeeltelijk", "Nee"] },
    { id: "conditionalAccess", label: "Conditional Access policies", type: "select", options: ["Ja", "Nee"] },
    { id: "adminAccounts", label: "Aantal admin accounts", type: "number" },
    { id: "sso", label: "Single Sign-On actief", type: "select", options: ["Ja", "Nee"] },
    { id: "guestAccess", label: "Gastaccounts toegestaan", type: "select", options: ["Ja", "Nee"] },
    { id: "passwordPolicy", label: "Sterk wachtwoordbeleid", type: "select", options: ["Ja", "Nee"] },
    { id: "pim", label: "Privileged Identity Management", type: "select", options: ["Ja", "Nee"] },
    { id: "identityLogging", label: "Identity logging actief", type: "select", options: ["Ja", "Nee"] },
    { id: "onboarding", label: "Automatische onboarding", type: "select", options: ["Ja", "Nee"] },
    { id: "offboarding", label: "Automatische offboarding", type: "select", options: ["Ja", "Nee"] }
  ],

  devices: [
    { id: "laptops", label: "Aantal laptops", type: "number" },
    { id: "mobiles", label: "Aantal mobiele devices", type: "number" },
    { id: "desktops", label: "Aantal desktops", type: "number" },
    { id: "intune", label: "Microsoft Intune device management", type: "select", options: ["Ja", "Nee"] },
    { id: "autopilot", label: "Windows Autopilot gebruik", type: "select", options: ["Ja", "Nee"] },
    { id: "encryption", label: "Disk encryptie (BitLocker)", type: "select", options: ["Ja", "Nee"] },
    { id: "compliancePolicies", label: "Device compliance policies", type: "select", options: ["Ja", "Nee"] },
    { id: "edr", label: "Endpoint security (EDR)", type: "select", options: ["Ja", "Nee"] },
    { id: "byod", label: "BYOD toegestaan", type: "select", options: ["Ja", "Nee"] },
    { id: "deviceLifecycle", label: "Device lifecycle beheer", type: "select", options: ["Ja", "Nee"] }
  ],

  servers: [
    { id: "serverCount", label: "Aantal servers", type: "number" },
    { id: "virtualization", label: "Virtualisatie platform", type: "select", options: ["VMware", "Hyper-V", "Geen"] },
    { id: "serverMonitoring", label: "Server monitoring", type: "select", options: ["Ja", "Nee"] },
    { id: "serverBackups", label: "Server backups", type: "select", options: ["Ja", "Nee"] },
    { id: "serverPatching", label: "Server patching", type: "select", options: ["Ja", "Nee"] },
    { id: "serverSecurity", label: "Server hardening", type: "select", options: ["Ja", "Nee"] },
    { id: "cloudServers", label: "Servers in cloud", type: "select", options: ["Ja", "Nee"] },
    { id: "hybridInfra", label: "Hybride infrastructuur", type: "select", options: ["Ja", "Nee"] },
    { id: "redundancy", label: "Server redundantie", type: "select", options: ["Ja", "Nee"] },
    { id: "capacity", label: "Capaciteitsmonitoring", type: "select", options: ["Ja", "Nee"] }
  ],

  netwerk: [
    { id: "firewall", label: "Firewall aanwezig", type: "select", options: ["Ja", "Nee"] },
    { id: "vpn", label: "VPN toegang", type: "select", options: ["Ja", "Nee"] },
    { id: "segmentation", label: "Netwerk segmentatie", type: "select", options: ["Ja", "Nee"] },
    { id: "wifi", label: "Zakelijk WiFi", type: "select", options: ["Ja", "Nee"] },
    { id: "guestWifi", label: "Gast WiFi", type: "select", options: ["Ja", "Nee"] },
    { id: "monitoringNet", label: "Netwerk monitoring", type: "select", options: ["Ja", "Nee"] },
    { id: "switches", label: "Managed switches", type: "select", options: ["Ja", "Nee"] },
    { id: "internetRedundancy", label: "Internet redundantie", type: "select", options: ["Ja", "Nee"] },
    { id: "networkSecurity", label: "Netwerk security policies", type: "select", options: ["Ja", "Nee"] },
    { id: "networkDocs", label: "Netwerk documentatie", type: "select", options: ["Ja", "Nee"] }
  ],

  security: [
    { id: "defender", label: "Microsoft Defender actief", type: "select", options: ["Ja", "Nee"] },
    { id: "phishing", label: "Phishing bescherming", type: "select", options: ["Ja", "Nee"] },
    { id: "securityPolicies", label: "Security policies aanwezig", type: "select", options: ["Ja", "Nee"] },
    { id: "vulnerability", label: "Vulnerability scanning", type: "select", options: ["Ja", "Nee"] },
    { id: "awareness", label: "Security awareness training", type: "select", options: ["Ja", "Nee"] },
    { id: "incidentResponse", label: "Incident response plan", type: "select", options: ["Ja", "Nee"] },
    { id: "emailSecurity", label: "Email security filtering", type: "select", options: ["Ja", "Nee"] },
    { id: "dataProtection", label: "Data protection beleid", type: "select", options: ["Ja", "Nee"] },
    { id: "securityAudit", label: "Security audits", type: "select", options: ["Ja", "Nee"] },
    { id: "soc", label: "SOC monitoring", type: "select", options: ["Ja", "Nee"] }
  ],

  backups: [
    { id: "backup", label: "Backups actief", type: "select", options: ["Ja", "Nee"] },
    { id: "backupFrequency", label: "Backup frequentie", type: "select", options: ["Dagelijks", "Wekelijks", "Maandelijks"] },
    { id: "backupTesting", label: "Backup restore tests", type: "select", options: ["Ja", "Nee"] },
    { id: "cloudBackup", label: "Cloud backups", type: "select", options: ["Ja", "Nee"] },
    { id: "retention", label: "Backup retentie", type: "select", options: ["Ja", "Nee"] },
    { id: "backupMonitoring", label: "Backup monitoring", type: "select", options: ["Ja", "Nee"] },
    { id: "backupSecurity", label: "Backup security", type: "select", options: ["Ja", "Nee"] },
    { id: "immutable", label: "Immutable backups", type: "select", options: ["Ja", "Nee"] },
    { id: "offsite", label: "Offsite backup", type: "select", options: ["Ja", "Nee"] },
    { id: "backupDocs", label: "Backup documentatie", type: "select", options: ["Ja", "Nee"] }
  ],

  apps: [
    { id: "erpApp", label: "ERP applicatie", type: "text" },
    { id: "crmApp", label: "CRM applicatie", type: "text" },
    { id: "financeApp", label: "Financiële applicatie", type: "text" },
    { id: "hrApp", label: "HR applicatie", type: "text" },
    { id: "industryApp", label: "Branche specifieke applicatie", type: "text" },
    { id: "documentManagement", label: "Document management systeem", type: "text" },
    { id: "planningApp", label: "Planning software", type: "text" },
    { id: "supportApp", label: "Support / ticketing applicatie", type: "text" },
    { id: "integration", label: "Integraties tussen applicaties", type: "select", options: ["Ja", "Nee"] },
    { id: "saasApps", label: "Gebruik SaaS applicaties", type: "select", options: ["Ja", "Nee"] }
  ],

  voip: [
    { id: "voipUsers", label: "Aantal VoIP users", type: "number" },
    { id: "platform", label: "Telefonie platform", type: "select", options: ["3CX", "Teams", "Anders"] },
    { id: "provider", label: "Telefonie provider", type: "text" },
    { id: "callRecording", label: "Call recording actief", type: "select", options: ["Ja", "Nee"] },
    { id: "ivr", label: "IVR menu aanwezig", type: "select", options: ["Ja", "Nee"] },
    { id: "voipMonitoring", label: "Telefonie monitoring", type: "select", options: ["Ja", "Nee"] },
    { id: "softphones", label: "Gebruik softphones", type: "select", options: ["Ja", "Nee"] },
    { id: "mobileIntegration", label: "Mobiele integratie", type: "select", options: ["Ja", "Nee"] },
    { id: "callQueues", label: "Call queues ingesteld", type: "select", options: ["Ja", "Nee"] },
    { id: "voipBackup", label: "Fallback telefonie oplossing", type: "select", options: ["Ja", "Nee"] }
  ],

  strategie: [
    { id: "cloudStrategy", label: "Cloud strategie", type: "select", options: ["Ja", "Nee"] },
    { id: "aiUsage", label: "Gebruik AI tools", type: "select", options: ["Ja", "Nee"] },
    { id: "securityStrategy", label: "Security strategie aanwezig", type: "select", options: ["Ja", "Nee"] },
    { id: "growthStrategy", label: "IT ondersteunt groeistrategie", type: "select", options: ["Ja", "Nee"] },
    { id: "automationStrategy", label: "Automatisering roadmap", type: "select", options: ["Ja", "Nee"] },
    { id: "dataStrategy", label: "Data strategie aanwezig", type: "select", options: ["Ja", "Nee"] },
    { id: "innovation", label: "Innovatie initiatieven", type: "select", options: ["Ja", "Nee"] },
    { id: "itRoadmap", label: "IT roadmap aanwezig", type: "select", options: ["Ja", "Nee"] },
    { id: "vendorStrategy", label: "Leveranciersstrategie", type: "select", options: ["Ja", "Nee"] },
    { id: "budgetPlanning", label: "Meerjarige IT budget planning", type: "select", options: ["Ja", "Nee"] }
  ]
};

// =====================================================
// DOMAIN INTRO
// =====================================================

const domainIntro = {
  organisatie: "Inventarisatie van de organisatie en omvang van de IT omgeving.",
  itbeheer: "Hoe IT beheer momenteel is georganiseerd.",
  identity: "Controle van identity security en toegang tot systemen.",
  devices: "Inventarisatie van werkplekken en device management.",
  servers: "Servers en infrastructuur analyse.",
  netwerk: "Netwerk architectuur en connectiviteit.",
  security: "Security maatregelen en bescherming tegen cyberdreigingen.",
  backups: "Controle van backup strategie en herstel mogelijkheden.",
  apps: "Belangrijkste bedrijfsapplicaties.",
  voip: "Telefonie infrastructuur.",
  strategie: "IT strategie en toekomstplannen.",
  analyse: "Analyse van risico's en verbeterpunten.",
  documentatie: "Volledig overzicht van alle verzamelde IT informatie."
};

// =====================================================
// STEPS
// =====================================================

const steps = [
  { id: "organisatie", title: "Organisatie", questions: questionLibrary.organisatie },
  { id: "itbeheer", title: "Beheer", questions: questionLibrary.itbeheer },
  { id: "identity", title: "Identity", questions: questionLibrary.identity },
  { id: "devices", title: "Devices", questions: questionLibrary.devices },
  { id: "servers", title: "Servers", questions: questionLibrary.servers },
  { id: "netwerk", title: "Netwerk", questions: questionLibrary.netwerk },
  { id: "security", title: "Security", questions: questionLibrary.security },
  { id: "backups", title: "Backups", questions: questionLibrary.backups },
  { id: "apps", title: "Applicaties", questions: questionLibrary.apps },
  { id: "voip", title: "VoIP", questions: questionLibrary.voip },
  { id: "strategie", title: "Strategie", questions: questionLibrary.strategie },
  { id: "analyse", title: "Analyse", questions: [] },
  { id: "documentatie", title: "IT Documentatie", questions: [] }
];

export default function MSPIntakeWizard() {
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState({});

  const step = steps[stepIndex];

  function handleChange(id, value) {
    setAnswers(prev => ({ ...prev, [id]: value }));
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white">

      {/* HEADER */}

      <div className="bg-white border-b sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-8 py-4 flex items-center justify-between">

          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-orange-500 rounded-xl" />
            <div>
              <div className="text-xs text-gray-500">Skrepr</div>
              <div className="font-semibold">IT Discovery Assessment</div>
            </div>
          </div>

          <span className="text-gray-500 text-sm">
            Stap {stepIndex + 1} / {steps.length}
          </span>

        </div>

        <div className="w-full h-2 bg-gray-100">
          <div
            className="h-full bg-orange-500"
            style={{ width: `${((stepIndex + 1) / steps.length) * 100}%` }}
          />
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-8 flex gap-10">

        {/* SIDEBAR */}

        <div className="w-64 hidden lg:block">
          <Card>
            <CardContent className="p-5 space-y-3">

              {steps.map((s, i) => {
                const Icon = stepIcons[s.id];
                const active = i === stepIndex;

                return (
                  <button
                    key={s.id}
                    onClick={() => setStepIndex(i)}
                    className={`w-full flex items-center gap-2 p-2.5 rounded-lg border text-sm transition-all ${active ? "bg-orange-50 border-orange-300" : "border-gray-200 hover:bg-gray-50"}`}
                  >
                    {Icon && <Icon size={16} />}
                    {s.title}
                  </button>
                );
              })}

            </CardContent>
          </Card>
        </div>

        {/* MAIN CONTENT */}

        <div className="flex-1">
          <Card>
            <CardContent className="p-8 space-y-6">

              <h2 className="text-xl font-semibold flex items-center gap-2">
                {stepIcons[step.id] && React.createElement(stepIcons[step.id], { size: 20 })}
                {step.title}
              </h2>

              {/* INTRO */}

              <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
                <p className="text-sm text-gray-800 leading-relaxed">
                  {domainIntro[step.id]}
                </p>
              </div>

              {/* QUESTIONS */}

              {step.questions.length > 0 && (
                <div className="grid md:grid-cols-2 gap-6">

                  {step.questions.map(q => (
                    <div key={q.id} className="border rounded-xl p-5 space-y-4 shadow-sm bg-white">

                      <h3 className="text-sm font-semibold">{q.label}</h3>

                      {q.type === "text" && (
                        <input
                          className="border rounded-md px-2 py-1 text-sm w-full"
                          onChange={e => handleChange(q.id, e.target.value)}
                        />
                      )}

                      {q.type === "number" && (
                        <input
                          type="number"
                          className="border rounded-md px-2 py-1 text-sm w-full"
                          onChange={e => handleChange(q.id, Number(e.target.value))}
                        />
                      )}

                      {q.type === "select" && (
                        <div className="flex gap-2 flex-wrap">
                          {q.options.map(opt => (
                            <button
                              key={opt}
                              onClick={() => handleChange(q.id, opt)}
                              className={`px-3 py-1 text-xs rounded-full border ${answers[q.id] === opt ? "bg-orange-500 text-white border-orange-500" : "border-gray-200"}`}
                            >
                              {opt}
                            </button>
                          ))}
                        </div>
                      )}

                    </div>
                  ))}

                </div>
              )}

              {/* ANALYSE */}

              {step.id === "analyse" && (
                <div className="space-y-6">

                  <div className="border rounded-xl p-6 bg-white">
                    <h3 className="font-semibold mb-3">🚨 Kritieke risico's</h3>
                    <ul className="text-sm text-gray-700 space-y-1">
                      <li>MFA niet volledig actief</li>
                      <li>Endpoint security ontbreekt</li>
                      <li>Geen betrouwbare backup strategie</li>
                    </ul>
                  </div>

                  <div className="border rounded-xl p-6 bg-white">
                    <h3 className="font-semibold mb-3">⚡ Quick wins</h3>
                    <ul className="text-sm text-gray-700 space-y-1">
                      <li>Activeer MFA voor alle accounts</li>
                      <li>Activeer Microsoft Defender</li>
                    </ul>
                  </div>

                </div>
              )}

              {/* DOCUMENTATION */}

              {step.id === "documentatie" && (
                <div className="space-y-10">

                  {Object.keys(questionLibrary).map(domain => (
                    <div key={domain} className="space-y-4">

                      <div className="flex items-center gap-2 text-lg font-semibold">
                        {stepIcons[domain] && React.createElement(stepIcons[domain], { size: 18 })}
                        {domain}
                      </div>

                      <div className="grid md:grid-cols-2 gap-4">

                        {questionLibrary[domain].map(q => (
                          <div key={q.id} className="border rounded-xl p-4 bg-white text-sm">

                            <div className="font-medium">{q.label}</div>

                            <div className="text-gray-700">
                              {answers[q.id] ? String(answers[q.id]) : "— niet ingevuld —"}
                            </div>

                          </div>
                        ))}

                      </div>

                    </div>
                  ))}

                </div>
              )}

              {/* NAVIGATION */}

              <div className="flex justify-between pt-6 border-t">
                <button
                  onClick={() => setStepIndex(Math.max(0, stepIndex - 1))}
                  disabled={stepIndex === 0}
                  className="px-4 py-2 rounded-lg text-sm border"
                >
                  ← Vorige
                </button>

                <button
                  onClick={() => setStepIndex(Math.min(steps.length - 1, stepIndex + 1))}
                  disabled={stepIndex === steps.length - 1}
                  className="px-4 py-2 rounded-lg text-sm text-white bg-orange-500"
                >
                  Volgende →
                </button>
              </div>

            </CardContent>
          </Card>
        </div>

      </div>

    </div>
  );
}
