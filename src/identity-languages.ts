export const hankoIdentityLocales = [
  "en",
  "fr",
  "es",
  "de",
  "it",
  "pt-BR",
  "ar",
  "he",
] as const;
export type HankoIdentityLocale = (typeof hankoIdentityLocales)[number];
export function resolveHankoIdentityLocale(
  value?: string,
): HankoIdentityLocale {
  try {
    const tag = new Intl.Locale(value || "en").toString();
    if ((hankoIdentityLocales as readonly string[]).includes(tag))
      return tag as HankoIdentityLocale;
    const base = tag.split("-")[0];
    if (base === "pt") return "pt-BR";
    if ((hankoIdentityLocales as readonly string[]).includes(base!))
      return base as HankoIdentityLocale;
  } catch {
    /* Unknown or invalid language tags fall back to English. */
  }
  return "en";
}
export function hankoIdentityDirection(locale?: string): "ltr" | "rtl" {
  return ["ar", "he"].includes(resolveHankoIdentityLocale(locale))
    ? "rtl"
    : "ltr";
}
export const additionalHankoIdentityMessages = {
  es: {
    profile: "Mi perfil",
    organizations: "Organizaciones",
    access: "Mis accesos",
    security: "Seguridad",
    loading: "Cargando…",
    retry: "Reintentar",
    unavailable: "Esta información no está disponible.",
    empty: "No hay organizaciones disponibles para tu cuenta.",
    name: "Nombre",
    email: "Correo electrónico",
    role: "Rol",
    members: "Miembros",
    save: "Guardar",
    saved: "Guardado.",
    cancel: "Cancelar",
    remove: "Eliminar",
    confirm: "Confirmar eliminación",
    create: "Crear organización",
    slug: "Identificador",
    description: "Descripción",
    website: "Sitio web",
    invite: "Invitar",
    edit: "Editar mis datos",
    password: "Cambiar contraseña",
    otp: "Configurar un autenticador",
    logout: "Cerrar sesión",
    noRoles: "No hay ningún rol asignado.",
    resources: "Recursos",
    actions: "Acciones",
    noMembers: "Todavía no hay miembros.",
    details: "Datos de la organización",
    readOnly: "Tienes acceso de solo lectura a esta organización.",
    failed: "El cambio no se ha guardado. Inténtalo de nuevo.",
    editHint:
      "Confirmas tu identidad en la página de inicio de sesión y vuelves aquí.",
    passwordTitle: "Contraseña",
    passwordHint:
      "Confirmas tu identidad en la página de inicio de sesión y eliges una nueva contraseña.",
    otpTitle: "Verificación en dos pasos",
    otpHint:
      "Una aplicación en tu teléfono te da un código que introduces después de la contraseña.",
    logoutTitle: "Sesión",
    logoutHint: "Cierra la sesión si compartes este dispositivo.",
  },
  de: {
    profile: "Mein Profil",
    organizations: "Organisationen",
    access: "Meine Zugriffe",
    security: "Sicherheit",
    loading: "Laden…",
    retry: "Erneut versuchen",
    unavailable: "Diese Informationen sind nicht verfügbar.",
    empty: "Für Ihr Konto ist keine Organisation verfügbar.",
    name: "Name",
    email: "E-Mail",
    role: "Rolle",
    members: "Mitglieder",
    save: "Speichern",
    saved: "Gespeichert.",
    cancel: "Abbrechen",
    remove: "Entfernen",
    confirm: "Entfernen bestätigen",
    create: "Organisation erstellen",
    slug: "Kennung",
    description: "Beschreibung",
    website: "Webseite",
    invite: "Einladen",
    edit: "Meine Daten bearbeiten",
    password: "Passwort ändern",
    otp: "Authentifikator einrichten",
    logout: "Abmelden",
    noRoles: "Keine Rolle zugewiesen.",
    resources: "Ressourcen",
    actions: "Aktionen",
    noMembers: "Noch keine Mitglieder.",
    details: "Organisationsdetails",
    readOnly: "Sie haben nur Lesezugriff auf diese Organisation.",
    failed: "Die Änderung wurde nicht gespeichert. Versuchen Sie es erneut.",
    editHint:
      "Sie bestätigen Ihre Identität auf der Anmeldeseite und kehren dann hierher zurück.",
    passwordTitle: "Passwort",
    passwordHint:
      "Sie bestätigen Ihre Identität auf der Anmeldeseite und wählen dann ein neues Passwort.",
    otpTitle: "Bestätigung in zwei Schritten",
    otpHint:
      "Eine App auf Ihrem Telefon zeigt einen Code an, den Sie nach dem Passwort eingeben.",
    logoutTitle: "Sitzung",
    logoutHint: "Melden Sie sich ab, wenn Sie dieses Gerät mit anderen teilen.",
  },
  it: {
    profile: "Il mio profilo",
    organizations: "Organizzazioni",
    access: "I miei accessi",
    security: "Sicurezza",
    loading: "Caricamento…",
    retry: "Riprova",
    unavailable: "Queste informazioni non sono disponibili.",
    empty: "Nessuna organizzazione è disponibile per il tuo account.",
    name: "Nome",
    email: "Email",
    role: "Ruolo",
    members: "Membri",
    save: "Salva",
    saved: "Salvato.",
    cancel: "Annulla",
    remove: "Rimuovi",
    confirm: "Conferma rimozione",
    create: "Crea organizzazione",
    slug: "Identificatore",
    description: "Descrizione",
    website: "Sito web",
    invite: "Invita",
    edit: "Modifica i miei dati",
    password: "Cambia password",
    otp: "Configura un autenticatore",
    logout: "Esci",
    noRoles: "Nessun ruolo assegnato.",
    resources: "Risorse",
    actions: "Azioni",
    noMembers: "Nessun membro presente.",
    details: "Dettagli organizzazione",
    readOnly: "Hai accesso in sola lettura a questa organizzazione.",
    failed: "La modifica non è stata salvata. Riprova.",
    editHint:
      "Confermi la tua identità nella pagina di accesso, poi torni qui.",
    passwordTitle: "Password",
    passwordHint:
      "Confermi la tua identità nella pagina di accesso, poi scegli una nuova password.",
    otpTitle: "Verifica in due passaggi",
    otpHint:
      "Un’app sul telefono ti fornisce un codice da inserire dopo la password.",
    logoutTitle: "Sessione",
    logoutHint: "Esci se condividi questo dispositivo.",
  },
  "pt-BR": {
    profile: "Meu perfil",
    organizations: "Organizações",
    access: "Meus acessos",
    security: "Segurança",
    loading: "Carregando…",
    retry: "Tentar novamente",
    unavailable: "Estas informações não estão disponíveis.",
    empty: "Nenhuma organização está disponível para sua conta.",
    name: "Nome",
    email: "E-mail",
    role: "Função",
    members: "Membros",
    save: "Salvar",
    saved: "Salvo.",
    cancel: "Cancelar",
    remove: "Remover",
    confirm: "Confirmar remoção",
    create: "Criar organização",
    slug: "Identificador",
    description: "Descrição",
    website: "Site",
    invite: "Convidar",
    edit: "Editar meus dados",
    password: "Alterar senha",
    otp: "Configurar um autenticador",
    logout: "Sair",
    noRoles: "Nenhuma função atribuída.",
    resources: "Recursos",
    actions: "Ações",
    noMembers: "Ainda não há membros.",
    details: "Dados da organização",
    readOnly: "Você tem acesso somente de leitura a esta organização.",
    failed: "A alteração não foi salva. Tente novamente.",
    editHint:
      "Você confirma sua identidade na página de login e depois volta para cá.",
    passwordTitle: "Senha",
    passwordHint:
      "Você confirma sua identidade na página de login e depois escolhe uma nova senha.",
    otpTitle: "Verificação em duas etapas",
    otpHint:
      "Um aplicativo no seu celular fornece um código para digitar depois da senha.",
    logoutTitle: "Sessão",
    logoutHint: "Saia se você compartilha este dispositivo.",
  },
  ar: {
    profile: "ملفي الشخصي",
    organizations: "المؤسسات",
    access: "صلاحيات الوصول",
    security: "الأمان",
    loading: "جارٍ التحميل…",
    retry: "إعادة المحاولة",
    unavailable: "هذه المعلومات غير متاحة.",
    empty: "لا توجد مؤسسة متاحة لحسابك.",
    name: "الاسم",
    email: "البريد الإلكتروني",
    role: "الدور",
    members: "الأعضاء",
    save: "حفظ",
    saved: "تم الحفظ.",
    cancel: "إلغاء",
    remove: "إزالة",
    confirm: "تأكيد الإزالة",
    create: "إنشاء مؤسسة",
    slug: "المعرّف",
    description: "الوصف",
    website: "الموقع الإلكتروني",
    invite: "دعوة",
    edit: "تعديل معلوماتي",
    password: "تغيير كلمة المرور",
    otp: "إعداد تطبيق مصادقة",
    logout: "تسجيل الخروج",
    noRoles: "لم يتم تعيين أي دور.",
    resources: "الموارد",
    actions: "الإجراءات",
    noMembers: "لا يوجد أعضاء بعد.",
    details: "تفاصيل المؤسسة",
    readOnly: "لديك صلاحية القراءة فقط في هذه المؤسسة.",
    failed: "لم يتم حفظ التغيير. حاول مرة أخرى.",
    editHint: "تؤكد هويتك في صفحة تسجيل الدخول ثم تعود إلى هنا.",
    passwordTitle: "كلمة المرور",
    passwordHint: "تؤكد هويتك في صفحة تسجيل الدخول ثم تختار كلمة مرور جديدة.",
    otpTitle: "التحقق بخطوتين",
    otpHint: "يمنحك تطبيق على هاتفك رمزًا تدخله بعد كلمة المرور.",
    logoutTitle: "الجلسة",
    logoutHint: "سجّل الخروج إذا كنت تشارك هذا الجهاز.",
  },
  he: {
    profile: "הפרופיל שלי",
    organizations: "ארגונים",
    access: "הגישה שלי",
    security: "אבטחה",
    loading: "בטעינה…",
    retry: "ניסיון חוזר",
    unavailable: "המידע אינו זמין.",
    empty: "אין ארגון זמין לחשבון שלך.",
    name: "שם",
    email: "דוא״ל",
    role: "תפקיד",
    members: "חברים",
    save: "שמירה",
    saved: "נשמר.",
    cancel: "ביטול",
    remove: "הסרה",
    confirm: "אישור ההסרה",
    create: "יצירת ארגון",
    slug: "מזהה",
    description: "תיאור",
    website: "אתר",
    invite: "הזמנה",
    edit: "עריכת הפרטים שלי",
    password: "שינוי סיסמה",
    otp: "הגדרת מאמת",
    logout: "יציאה",
    noRoles: "לא הוקצה תפקיד.",
    resources: "משאבים",
    actions: "פעולות",
    noMembers: "עדיין אין חברים.",
    details: "פרטי הארגון",
    readOnly: "יש לך גישה לקריאה בלבד לארגון זה.",
    failed: "השינוי לא נשמר. יש לנסות שוב.",
    editHint: "מאמתים את הזהות בדף הכניסה וחוזרים לכאן.",
    passwordTitle: "סיסמה",
    passwordHint: "מאמתים את הזהות בדף הכניסה ובוחרים סיסמה חדשה.",
    otpTitle: "אימות דו-שלבי",
    otpHint: "אפליקציה בטלפון מציגה קוד שמזינים אחרי הסיסמה.",
    logoutTitle: "הפעלה",
    logoutHint: "יש לצאת אם המכשיר משותף.",
  },
} satisfies Record<
  "es" | "de" | "it" | "pt-BR" | "ar" | "he",
  Record<
    | "profile"
    | "organizations"
    | "access"
    | "security"
    | "loading"
    | "retry"
    | "unavailable"
    | "empty"
    | "name"
    | "email"
    | "role"
    | "members"
    | "save"
    | "saved"
    | "cancel"
    | "remove"
    | "confirm"
    | "create"
    | "slug"
    | "description"
    | "website"
    | "failed"
    | "editHint"
    | "passwordTitle"
    | "passwordHint"
    | "otpTitle"
    | "otpHint"
    | "logoutTitle"
    | "logoutHint"
    | "invite"
    | "edit"
    | "password"
    | "otp"
    | "logout"
    | "noRoles"
    | "resources"
    | "actions"
    | "noMembers"
    | "details"
    | "readOnly",
    string
  >
>;
