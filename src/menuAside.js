import {
  mdiAccountCircle,
  mdiMonitor,
  mdiGithub,
  mdiLock,
  mdiAlertCircle,
  mdiSquareEditOutline,
  mdiTable,
  mdiViewList,
  mdiTelevisionGuide,
  mdiResponsive,
  mdiPalette,
  mdiLogout,
} from '@mdi/js'

export const menuAsideMain = [
  {
    to: '/dashboard',
    icon: mdiMonitor,
    label: 'داشبورد',
  },
  {
    label: 'اطلاعات پایه سازمانی',
    icon: mdiTable,
    menu: [
      { label: 'چارت سازمانی', href: '/Employment-types' },
      { label: 'انواع استخدام', href: 'Employment-types.html' },
      { label: 'رده سازمانی', href: 'study-field.html' },
      { label: 'شایستگی‌ها', href: 'competency.html' },
      { label: 'اهداف', href: 'education-degree.html' },
    ],
  },
  {
    label: 'اطلاعات پایه آموزشی',
    icon: mdiTelevisionGuide,
    menu: [
      { label: 'مدارک تحصیلی', href: 'Employment-types.html' },
      { label: 'رشته‌های تحصیلی', href: 'Employment-types.html' },
      { label: 'روش آموزش', href: 'study-field.html' },
      { label: 'انواع آموزش', href: 'competency.html' },
      { label: 'انواع دوره', href: 'education-degree.html' },
      { label: 'ماهیت دوره', href: 'education-degree.html' },
      { label: 'دلایل درخواست دوره', href: 'education-degree.html' },
      { label: 'دلایل عدم نیاز به دوره', href: 'education-degree.html' },
    ],
  },
  {
    label: 'اطلاعات پایه اجرایی',
    icon: mdiViewList,
    menu: [{ label: 'مراکز آموزشی', href: 'Employment-types.html' }],
  },
  {
    label: 'مشاغل',
    icon: mdiViewList,
    menu: [
      { label: 'شغل', href: 'Employment-types.html' },
      { label: 'شرح وظیفه', href: 'Employment-types.html' },
      { label: 'رسته - رشته', href: 'Employment-types.html' },
      { label: 'مشاغل استاندارد', href: 'standard-job.html' },
    ],
  },
  {
    label: 'نیازسنجی',
    icon: mdiSquareEditOutline,
    menu: [
      { label: 'ابعاد نیازسنجی', href: 'Employment-types.html' },
      { label: 'اطلاعات نیازسنجی', href: 'Employment-types.html' },
      { label: 'دوره‌های آموزشی', href: 'Employment-types.html' },
      { label: 'تقویم‌های آموزشی', href: 'Employment-types.html' },
      { label: 'پودمان‌های آموزشی', href: 'Educational-bundle-list.html' },
      { label: 'بانک سوابق آموزشی', href: 'Training-Records-Repository.html' },
    ],
  },
  {
    label: 'برنامه‌ریزی و اجرا',
    icon: mdiMonitor,
    menu: [{ label: 'کلاس‌ها', href: 'Employment-types.html' }],
  },
  {
    label: 'فعالیت‌ها',
    icon: mdiTelevisionGuide,
    menu: [
      { label: 'آزمون‌ها', href: 'Employment-types.html' },
      { label: 'تمرین‌ها', href: 'Employment-types.html' },
      { label: 'تالار گفتگوها', href: 'Employment-types.html' },
      { label: 'نظرسنجی‌ها', href: 'Employment-types.html' },
      { label: 'کلاس‌های مجازی', href: 'Employment-types.html' },
      { label: 'سیتراها', href: 'Employment-types.html' },
      { label: 'پروژه‌ها', href: 'Employment-types.html' },
    ],
  },
  {
    label: 'گیمیفیکیشن',
    icon: mdiPalette,
    menu: [
      { label: 'نشان', href: 'Employment-types.html' },
      { label: 'نفرات برتر', href: 'Employment-types.html' },
      { label: 'تنظیمات گیمیفیکیشن', href: 'Employment-types.html' },
    ],
  },
  {
    label: 'سوالات',
    icon: mdiSquareEditOutline,
    menu: [
      { label: 'سوالات متداول', href: 'Employment-types.html' },
      { label: 'پرسش و پاسخ', href: 'Employment-types.html' },
    ],
  },
  {
    label: 'پیام‌ها',
    icon: mdiViewList,
    menu: [
      { label: 'پیام‌های دریافتی', href: 'Employment-types.html' },
      { label: 'پیام‌های ارسالی', href: 'Employment-types.html' },
    ],
  },
  {
    label: 'اعلانات',
    icon: mdiAlertCircle,
    menu: [{ label: 'کلاس‌ها', href: 'Employment-types.html' }],
  },
  {
    label: 'اثربخشی',
    icon: mdiViewList,
    menu: [
      { label: 'طیف‌های پرسشنامه', href: 'Employment-types.html' },
      { label: 'پرسشنامه‌ها', href: 'Questionnaire-list.html' },
    ],
  },
  {
    label: 'مدیریت کاربران',
    icon: mdiAccountCircle,
    menu: [
      { label: 'کاربران', href: 'Employment-types.html' },
      { label: 'پرسنل', href: 'Employment-types.html' },
      { label: 'اساتید', href: 'Employment-types.html' },
      { label: 'راهبران', href: 'Employment-types.html' },
      { label: 'کارآموزان', href: 'Traniees-management.html' },
      { label: 'نقش‌ها', href: 'Employment-types.html' },
    ],
  },
  {
    label: 'فرآیندها',
    icon: mdiResponsive,
    menu: [
      { label: 'تأییدکنندگان', href: 'Approvers.html' },
      { label: 'گردش کار', href: 'Workflow.html' },
    ],
  },
  {
    label: 'گواهینامه‌ها',
    icon: mdiViewList,
    menu: [{ label: 'مدیریت قالب‌های گواهینامه', href: 'Certificate-template-management.html' }],
  },
  {
    label: 'درخواست‌ها',
    icon: mdiSquareEditOutline,
    menu: [
      { label: 'هدایت تحصیلی', href: 'Academic-Guidance-Requests-Management.html' },
      { label: 'مزایای آموزشی', href: 'Educational-Benefit-Requests.html' },
      { label: 'درخواست‌های تدریس', href: 'Teaching-Requests.html' },
      { label: 'درخواست‌های دوره', href: 'Course-Requests.html' },
      { label: 'درخواست‌های تطبیق مدرک', href: 'Document-matching-requests.html' },
    ],
  },
  {
    label: 'آمارها',
    icon: mdiMonitor,
    menu: [{ label: 'پراکندگی مشاغل', href: 'Employment-types.html' }],
  },
  {
    label: 'گزارشات',
    icon: mdiTable,
    menu: [
      { label: 'لاگ فعالیت‌ها', href: 'Employment-types.html' },
      { label: 'گزارشات کلاس', href: 'class-reports.html' },
      { label: 'گزارشات دوره', href: 'course-reports.html' },
      { label: 'گزارشات کاربران', href: 'User-reports.html' },
    ],
  },
  {
    label: 'گزارشات اختصاصی',
    icon: mdiTable,
    menu: [{ label: 'گزارش‌ها', href: 'Employment-types.html' }],
  },
  {
    label: 'تنظیمات',
    icon: mdiLock,
    menu: [
      { label: 'شخصی‌سازی متن‌ها', href: 'Employment-types.html' },
      { label: 'تنظیمات ظاهری', href: 'Employment-types.html' },
      { label: 'تنظیمات پیامک', href: 'Employment-types.html' },
      { label: 'تنظیمات ایمیل', href: 'Employment-types.html' },
      { label: 'تنظیمات مزایای آموزشی', href: 'Employment-types.html' },
      { label: 'تنظیمات حق‌الزحمه تدریس', href: 'Teaching-fee-setting.html' },
      { label: 'تنظیمات درخواست‌ها', href: 'Requests-setting.html' },
      { label: 'مدیریت صفحات جانبی', href: 'Side-pages-management.html' },
      { label: 'مدیریت فایل‌های قابل بارگذاری', href: 'Uploadable-File-Management.html' },
    ],
  },
  {
    label: 'تنظیمات پیشرفته',
    icon: mdiLock,
    menu: [
      { label: 'اجرای دستی سیتا', href: 'Sita.html' },
      { label: 'تنظیمات سیستم', href: 'System-setting.html' },
      { label: 'اجرای دستورات SQL', href: 'query_execution.html' },
      { label: 'لیست لاگ خطاها', href: 'ErrorLog-List.html' },
    ],
  },
  {
    label: 'پیام‌های آرشیو شده',
    icon: mdiViewList,
    menu: [
      { label: 'پیام‌های دریافتی', href: 'message-inbox.html' },
      { label: 'پیام‌های آرشیو شده', href: 'Archived-messages.html' },
    ],
  },
  {
    to: '/tables',
    label: 'Tables',
    icon: mdiTable,
  },
  {
    to: '/forms',
    label: 'Forms',
    icon: mdiSquareEditOutline,
  },
  {
    to: '/ui',
    label: 'UI',
    icon: mdiTelevisionGuide,
  },
  {
    to: '/responsive',
    label: 'Responsive',
    icon: mdiResponsive,
  },
  {
    to: '/',
    label: 'Styles',
    icon: mdiPalette,
  },
  {
    to: '/profile',
    label: 'Profile',
    icon: mdiAccountCircle,
  },
  {
    to: '/login',
    label: 'Login',
    icon: mdiLock,
  },
  {
    to: '/error',
    label: 'Error',
    icon: mdiAlertCircle,
  },
  {
    label: 'Dropdown',
    icon: mdiViewList,
    menu: [
      {
        label: 'Item One',
      },
      {
        label: 'Item Two',
      },
    ],
  },
  {
    href: 'https://github.com/justboil/admin-one-vue-tailwind',
    label: 'GitHub',
    icon: mdiGithub,
    target: '_blank',
  },
]

export const menuAsideBottom = [
  {
    label: 'Logout',
    icon: mdiLogout,
    color: 'info',
    isLogout: true,
  },
]
