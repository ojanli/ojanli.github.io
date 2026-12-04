<script setup>
import { computed, ref, onMounted } from 'vue'
import { useMainStore } from '@/stores/main'
import {
  mdiAccountMultiple,
  mdiCartOutline,
  mdiChartTimelineVariant,
  mdiMonitorCellphone,
  mdiReload,
  mdiGithub,
  mdiChartPie,
} from '@mdi/js'
import * as chartConfig from '@/components/Charts/chart.config.js'
import LineChart from '@/components/Charts/LineChart.vue'
import SectionMain from '@/components/SectionMain.vue'
import CardBoxWidget from '@/components/CardBoxWidget.vue'
import CardBox from '@/components/CardBox.vue'
import TableSampleClients from '@/components/TableSampleClients.vue'
import NotificationBar from '@/components/NotificationBar.vue'
import BaseButton from '@/components/BaseButton.vue'
import CardBoxTransaction from '@/components/CardBoxTransaction.vue'
import CardBoxClient from '@/components/CardBoxClient.vue'
import LayoutAuthenticated from '@/layouts/LayoutAuthenticated.vue'
import SectionTitleLineWithButton from '@/components/SectionTitleLineWithButton.vue'
import SectionBannerStarOnGitHub from '@/components/SectionBannerStarOnGitHub.vue'
import DashboardPortfolioCard from '@/components/DashboardPortfolioCard.vue'

const portfolioCards = [
  {
    title: 'JavaScript & jQuery & Ajax',
    description: 'Tehran Institute of Technology 1402-1403',
    image: '/images/portfolio/project-1.jpg',
  },
  {
    title: 'Responsive design, Bootstrap, Sass',
    description: 'Tehran Institute of Technology 1402-1401',
    image: '/images/portfolio/project-2.jpg',
  },
  {
    title: 'Web design: HTML5,CSS3',
    description: 'Tehran Institute of Technology 1401-1400',
    image: '/images/portfolio/project-3.jpg',
  },
  {
    title: 'Computer Engineering',
    description: 'Islamic Azad University،Science And Research Branch 1402-1405',
    image: '/images/portfolio/project-4.jpg',
  },
  {
    title: 'Information technology engineering',
    description: 'Islamic Azad University Central Tehran Branch 1398-1401',
    image: '/images/portfolio/project-4.jpg',
  },
]

const chartData = ref(null)

const fillChartData = () => {
  chartData.value = chartConfig.sampleChartData()
}

onMounted(() => {
  fillChartData()
})

const mainStore = useMainStore()

const clientBarItems = computed(() => mainStore.clients.slice(0, 4))

const transactionBarItems = computed(() => mainStore.history)
</script>

<template>
  <LayoutAuthenticated>
    <SectionMain>
      <div class="template-original" dir="rtl">
        <div class="row g-5 g-xl-10">
          <!--begin::Col-->
          <div class="col-xl-3 col-lg-6 col-md-6">
            <div class="card h-lg-100" style="padding: 20px">
              <div class="row">
                <div class="col-lg-9">
                  <h5 style="margin-bottom: 10px">نام و نام خانوادگییییی</h5>

                  <p style="font-size: smaller; margin-right: 7px">
                    نام کاربری ( نقش سیستمی گیسووو )
                  </p>
                </div>
                <div class="col-lg-3">
                  <img
                    src="/assets/media/avatars/300-16.jpg"
                    class="w-50px"
                    alt=""
                    style="border-radius: 50%"
                  />
                </div>
              </div>
            </div>
          </div>

          <!--end::Col-->
          <!--begin::Col-->
          <div class="col-xl-3 col-lg-6 col-md-6">
            <div class="card h-lg-100" style="padding: 20px">
              <div class="row">
                <div class="col-lg-9">
                  <h4 style="margin-bottom: 10px">تعداد دوره های مخصوص گیسو : 329</h4>
                  <a href="#" class="prof-btn">مشاهده لیست دوره های گیسو </a>
                </div>
                <div class="col-lg-3">
                  <img
                    src="/assets/media/Vesta/icons8-course-100.png"
                    class="w-50px"
                    alt=""
                    style="border-radius: 50%"
                  />
                </div>
              </div>
            </div>
          </div>

          <!--end::Col-->
          <!--begin::Col-->
          <div class="col-xl-3 col-lg-6 col-md-6">
            <!--<div class="card h-lg-100" style="padding: 20px;">
									<div class="row">
										<div class="col-lg-9">
											<h4 style="margin-bottom: 10px;">تعداد دوره های خاک‌برسری : 329</h4>
											<a href="#" class="prof-btn">مشاهده لیست دوره ها </a>
										</div>
										<div class="col-lg-3">
											<img src="/assets/media/Vesta/icons8-course-100.png" class="w-50px" alt="" style="border-radius: 50%">
										</div>
									</div>

								</div>-->
            <div
              id="kt_sliders_widget_1_slider"
              class="card card-flush carousel carousel-custom carousel-stretch slide h-xl-100"
              data-bs-ride="carousel"
              data-bs-interval="5000"
            >
              <!--begin::Header-->
              <ol
                class="carousel-indicators carousel-indicators-bullet carousel-indicators-active-primary mt-2 p-0"
              >
                <li
                  data-bs-target="#kt_sliders_widget_1_slider"
                  data-bs-slide-to="0"
                  class="active ms-1"
                ></li>
                <li
                  data-bs-target="#kt_sliders_widget_1_slider"
                  data-bs-slide-to="1"
                  class="ms-1"
                ></li>
                <li
                  data-bs-target="#kt_sliders_widget_1_slider"
                  data-bs-slide-to="2"
                  class="ms-1"
                ></li>
                <li
                  data-bs-target="#kt_sliders_widget_1_slider"
                  data-bs-slide-to="3"
                  class="ms-1"
                ></li>
              </ol>
              <!--end::Header-->
              <!--begin::Body-->
              <div class="card-body py-6">
                <!--begin::Carousel-->
                <div class="carousel-inner mt-n5">
                  <!--begin::Item-->
                  <div class="carousel-item active show">
                    <!--begin::Wrapper-->
                    <!--<div class="d-flex align-items-center mb-5">


												</div>-->
                    <div class="row">
                      <!--begin::Info-->
                      <div class="col-9">
                        <!--begin::Subtitle-->
                        <h4 class="fw-bold mb-3 text-gray-800">تعداد کاربران سایت گیسو</h4>
                        <!--end::Subtitle-->
                        <!--begin::Items-->
                        <div class="d-flex d-grid gap-5">
                          <!--begin::Item-->
                          <div class="d-flex flex-column me-4 flex-shrink-0">
                            <!--begin::Section-->
                            <span class="d-flex align-items-center fs-7 fw-bold mb-2 text-gray-400">
                              <i class="ki-duotone ki-right-square fs-6 me-2 text-gray-600">
                                <span class="path1"></span>
                                <span class="path2"></span> </i
                              >8600</span
                            >
                            <!--end::Section-->
                          </div>
                          <!--end::Item-->
                        </div>
                        <!--end::Items-->
                      </div>
                      <!--end::Info-->
                      <!--begin::Chart-->
                      <div class="col-3 flex-shrink-0">
                        <img
                          src="/assets/media/Vesta/icons8-users-100.png"
                          class="w-50px"
                          alt=""
                          style="border-radius: 50%"
                        />
                      </div>
                      <!--end::Chart-->
                    </div>
                    <!--end::Wrapper-->
                    <!--begin::Action-->
                    <div class="mb-2">
                      <a href="#" class="prof-btn">مشاهده لیست کاربران </a>
                    </div>
                    <!--end::Action-->
                  </div>
                  <!--end::Item-->
                  <!--begin::Item-->
                  <div class="carousel-item">
                    <!--begin::Wrapper-->
                    <!--<div class="d-flex align-items-center mb-5">


												</div>-->
                    <div class="row">
                      <!--begin::Info-->
                      <div class="col-9">
                        <!--begin::Subtitle-->
                        <h4 class="fw-bold mb-3 text-gray-800">تعداد پرسنل</h4>
                        <!--end::Subtitle-->
                        <!--begin::Items-->
                        <div class="d-flex d-grid gap-5">
                          <!--begin::Item-->
                          <div class="d-flex flex-column me-4 flex-shrink-0">
                            <!--begin::Section-->
                            <span class="d-flex align-items-center fs-7 fw-bold mb-2 text-gray-400">
                              <i class="ki-duotone ki-right-square fs-6 me-2 text-gray-600">
                                <span class="path1"></span>
                                <span class="path2"></span> </i
                              >963</span
                            >
                            <!--end::Section-->
                          </div>
                          <!--end::Item-->
                        </div>
                        <!--end::Items-->
                      </div>
                      <!--end::Info-->
                      <!--begin::Chart-->
                      <div class="col-3 flex-shrink-0">
                        <img
                          src="/assets/media/Vesta/icons8-users-100.png"
                          class="w-50px"
                          alt=""
                          style="border-radius: 50%"
                        />
                      </div>
                      <!--end::Chart-->
                    </div>
                    <!--end::Wrapper-->
                    <!--begin::Action-->
                    <div class="mb-2">
                      <a href="#" class="prof-btn">مشاهده لیست پرسنل </a>
                    </div>
                    <!--end::Action-->
                  </div>
                  <!--end::Item-->
                  <!--begin::Item-->
                  <div class="carousel-item">
                    <!--begin::Wrapper-->
                    <!--<div class="d-flex align-items-center mb-5">


												</div>-->
                    <div class="row">
                      <!--begin::Info-->
                      <div class="col-9">
                        <!--begin::Subtitle-->
                        <h4 class="fw-bold mb-3 text-gray-800">تعداد اساتید</h4>
                        <!--end::Subtitle-->
                        <!--begin::Items-->
                        <div class="d-flex d-grid gap-5">
                          <!--begin::Item-->
                          <div class="d-flex flex-column me-4 flex-shrink-0">
                            <!--begin::Section-->
                            <span class="d-flex align-items-center fs-7 fw-bold mb-2 text-gray-400">
                              <i class="ki-duotone ki-right-square fs-6 me-2 text-gray-600">
                                <span class="path1"></span>
                                <span class="path2"></span> </i
                              >119</span
                            >
                            <!--end::Section-->
                          </div>
                          <!--end::Item-->
                        </div>
                        <!--end::Items-->
                      </div>
                      <!--end::Info-->
                      <!--begin::Chart-->
                      <div class="col-3 flex-shrink-0">
                        <img
                          src="/assets/media/Vesta/icons8-users-100.png"
                          class="w-50px"
                          alt=""
                          style="border-radius: 50%"
                        />
                      </div>
                      <!--end::Chart-->
                    </div>
                    <!--end::Wrapper-->
                    <!--begin::Action-->
                    <div class="mb-2">
                      <a href="#" class="prof-btn">مشاهده لیست اساتید </a>
                    </div>
                    <!--end::Action-->
                  </div>
                  <!--end::Item-->
                  <!--begin::Item-->
                  <div class="carousel-item">
                    <!--begin::Wrapper-->
                    <!--<div class="d-flex align-items-center mb-5">


												</div>-->
                    <div class="row">
                      <!--begin::Info-->
                      <div class="col-9">
                        <!--begin::Subtitle-->
                        <h4 class="fw-bold mb-3 text-gray-800">تعداد راهبران</h4>
                        <!--end::Subtitle-->
                        <!--begin::Items-->
                        <div class="d-flex d-grid gap-5">
                          <!--begin::Item-->
                          <div class="d-flex flex-column me-4 flex-shrink-0">
                            <!--begin::Section-->
                            <span class="d-flex align-items-center fs-7 fw-bold mb-2 text-gray-400">
                              <i class="ki-duotone ki-right-square fs-6 me-2 text-gray-600">
                                <span class="path1"></span>
                                <span class="path2"></span> </i
                              >10</span
                            >
                            <!--end::Section-->
                          </div>
                          <!--end::Item-->
                        </div>
                        <!--end::Items-->
                      </div>
                      <!--end::Info-->
                      <!--begin::Chart-->
                      <div class="col-3 flex-shrink-0">
                        <img
                          src="/assets/media/Vesta/icons8-users-100.png"
                          class="w-50px"
                          alt=""
                          style="border-radius: 50%"
                        />
                      </div>
                      <!--end::Chart-->
                    </div>
                    <!--end::Wrapper-->
                    <!--begin::Action-->
                    <div class="mb-2">
                      <a href="#" class="prof-btn">مشاهده لیست راهبران </a>
                    </div>
                    <!--end::Action-->
                  </div>
                  <!--end::Item-->
                </div>
                <!--end::Carousel-->
              </div>
              <!--end::Body-->
            </div>
          </div>

          <!--end::Col-->
          <!--begin::Col-->

          <!--end::Col-->
          <div class="col-xl-3 col-lg-6 col-md-6">
            <div class="card h-lg-100" style="padding: 20px">
              <div class="row">
                <div class="col-lg-9">
                  <h4 class="mt-4" id="clock" style="display: inline"></h4>
                </div>
                <div class="col-lg-3">
                  <i class="fa-regular fa-clock" style="font-size: 50px; color: #00796b"></i>
                </div>
              </div>
            </div>
          </div>
        </div>
        <!--begin::Row-->
        <div class="row g-5 g-xl-10 mt-4">
          <!--begin::Col-->
          <div class="col-xl-4 col-lg-6 mb-xl-10">
            <!--begin::Lists Widget 19-->
            <div class="card card-flush h-xl-100">
              <!--begin::Heading-->
              <div
                class="card-header bgi-no-repeat bgi-size-cover bgi-position-y-top bgi-position-x-center align-items-start h-250px rounded"
                style="background-image:url('/assets/media/svg/shapes/top-green.png"
                data-bs-theme="light"
              >
                <!--begin::Title-->
                <h3 class="card-title align-items-start flex-column pt-15 text-white">
                  <span class="fw-bold fs-2x mb-3">عملیات تاییدیه</span>
                  <div class="fs-4 text-white">
                    <span class="opacity-75">شما در مجموع</span>
                    <span class="position-relative d-inline-block">
                      <a
                        href="./Cartable.html"
                        class="link-black opacity-75-hover fw-bold d-block mb-1"
                        style="color: rgb(51, 48, 48)"
                        >50 تاییدیه
                      </a>
                      <!--begin::Separator-->
                      <span
                        class="position-absolute border-body border-bottom start-0 bottom-0 w-100 border-2 opacity-50"
                      ></span>
                      <!--end::Separator-->
                    </span>
                    <span class="opacity-75">برای انجام دارید</span>
                  </div>
                </h3>
                <!--end::Title-->
              </div>
              <!--end::Heading-->
              <!--begin::Body-->
              <div class="card-body mt-n20">
                <!--begin::Stats-->
                <div class="mt-n20 position-relative">
                  <!--begin::Row-->
                  <div class="row g-3 g-lg-6">
                    <!--begin::Col-->
                    <a href="./Cartable.html" class="col-6">
                      <!--begin::Items-->
                      <div class="bg-opacity-70 rounded-2 bg-gray-100 px-6 py-5">
                        <!--begin::Symbol-->
                        <div class="symbol symbol-30px me-5 mb-8">
                          <span class="symbol-label">
                            <i class="ki-duotone ki-directbox-default fs-1 text-primary">
                              <span class="path1"></span>
                              <span class="path2"></span>
                              <span class="path3"></span>
                              <span class="path4"></span>
                            </i>
                          </span>
                        </div>
                        <!--end::Symbol-->
                        <!--begin::Stats-->
                        <div class="m-0">
                          <!--begin::Number-->
                          <span class="fw-bolder d-block fs-2qx lh-1 ls-n1 mb-1 text-gray-700"
                            >50</span
                          >
                          <!--end::Number-->
                          <!--begin::Desc-->
                          <span class="fw-semibold fs-6 text-gray-500">تاییدیه درخواست دوره</span>
                          <!--end::Desc-->
                        </div>
                        <!--end::Stats-->
                      </div>
                      <!--end::Items-->
                    </a>
                    <!--end::Col-->
                    <!--begin::Col-->
                    <div class="col-6">
                      <!--begin::Items-->
                      <div class="bg-opacity-70 rounded-2 bg-gray-100 px-6 py-5">
                        <!--begin::Symbol-->
                        <div class="symbol symbol-30px me-5 mb-8">
                          <span class="symbol-label">
                            <i class="fa-duotone fa-book-open-reader fs-1 text-primary me-2"></i>
                          </span>
                        </div>
                        <!--end::Symbol-->
                        <!--begin::Stats-->
                        <a href="./Cartable.html" class="m-0">
                          <!--begin::Number-->
                          <span class="fw-bolder d-block fs-2qx lh-1 ls-n1 mb-1 text-gray-700"
                            >6</span
                          >
                          <!--end::Number-->
                          <!--begin::Desc-->
                          <span class="fw-semibold fs-6 text-gray-500">تاییدیه هدایت تحصیلی</span>
                          <!--end::Desc-->
                        </a>
                        <!--end::Stats-->
                      </div>
                      <!--end::Items-->
                    </div>
                    <!--end::Col-->
                    <!--begin::Col-->
                    <a href="./Cartable.html" class="col-6">
                      <!--begin::Items-->
                      <div class="bg-opacity-70 rounded-2 bg-gray-100 px-6 py-5">
                        <!--begin::Symbol-->
                        <div class="symbol symbol-30px me-5 mb-8">
                          <span class="symbol-label">
                            <i class="ki-duotone ki-book-open fs-1 text-primary">
                              <span class="path1"></span>
                              <span class="path2"></span>
                              <span class="path3"></span>
                              <span class="path4"></span>
                            </i>
                          </span>
                        </div>
                        <!--end::Symbol-->
                        <!--begin::Stats-->
                        <div class="m-0">
                          <!--begin::Number-->
                          <span class="fw-bolder d-block fs-2qx lh-1 ls-n1 mb-1 text-gray-700"
                            >6</span
                          >
                          <!--end::Number-->
                          <!--begin::Desc-->
                          <span class="fw-semibold fs-6 text-gray-500">تاییدیه دوره</span>
                          <!--end::Desc-->
                        </div>
                        <!--end::Stats-->
                      </div>
                      <!--end::Items-->
                    </a>
                    <!--end::Col-->
                    <!--begin::Col-->
                    <div class="col-6">
                      <!--begin::Items-->
                      <div class="bg-opacity-70 rounded-2 bg-gray-100 px-6 py-5">
                        <!--begin::Symbol-->
                        <div class="symbol symbol-30px me-5 mb-8">
                          <span class="symbol-label">
                            <i class="ki-duotone ki-teacher fs-1 text-primary">
                              <span class="path1"></span>
                              <span class="path2"></span>
                            </i>
                          </span>
                        </div>
                        <!--end::Symbol-->
                        <!--begin::Stats-->
                        <a href="./Cartable.html" class="m-0">
                          <!--begin::Number-->
                          <span class="fw-bolder d-block fs-2qx lh-1 ls-n1 mb-1 text-gray-700"
                            >822</span
                          >
                          <!--end::Number-->
                          <!--begin::Desc-->
                          <span class="fw-semibold fs-6 text-gray-500">تاییدیه کلاس</span>
                          <!--end::Desc-->
                        </a>
                        <!--end::Stats-->
                      </div>
                      <!--end::Items-->
                    </div>
                    <!--end::Col-->
                  </div>
                  <!--end::Row-->
                </div>
                <!--end::Stats-->
              </div>
              <!--end::Body-->
            </div>
            <!--end::Lists Widget 19-->
          </div>
          <!--end::Col-->
          <div class="col-xl-4 mb-xl-10 mb-5">
            <div
              class="card border-transparent"
              data-bs-theme="light"
              style="background-color: #1c325e"
            >
              <!--begin::Body-->
              <div class="card-body d-flex ps-xl-7">
                <!--begin::Wrapper-->
                <div class="m-0">
                  <!--begin::Title-->
                  <div class="position-relative fs-2 z-index-2 fw-bold mb-4 text-white">
                    <span class="position-relative d-inline-block text-danger"></span>
                    آمار پراکندگی شغل
                  </div>
                  <span class="me-2 text-gray-400">
                    در این قسمت میتوانید پراکندگی مشاغل خود را بر اساس شعبه های موجود مشاهده نمایید.
                    <br />
                    خداوکیلی گیسو خیلی خفنه قبول دارین؟!
                  </span>

                  <!--end::Title-->
                  <!--begin::Action-->
                  <div class="mt-6 mb-3">
                    <a
                      href="./Job-distribution-report.html"
                      class="btn btn-danger fw-semibold custom-btn me-2"
                    >
                      مشاهده
                      <i class="ki-duotone ki-black-left fs-1"></i>
                    </a>
                  </div>
                  <!--begin::Action-->
                </div>
                <!--begin::Wrapper-->
                <!--begin::Illustration-->
                <img
                  src="/assets/media/illustrations/unitedpalms-1/19.png"
                  class="position-absolute h-120px end-0 bottom-0 me-1"
                  alt=""
                />
                <!--end::Illustration-->
              </div>
              <!--end::Body-->
            </div>
          </div>
          <!--begin::Col-->
          <div class="col-sm-6 col-xl-4 mb-xl-10">
            <!--begin::Card widget 2-->
            <div
              class="card shadow-none"
              style="
                background-color: #f1416c;
                background-image: url('/assets/media/svg/shapes/wave-bg-red.svg');
                background-size: cover;
              "
            >
              <!--begin::Body-->
              <div class="card-body d-flex flex-column justify-content-between">
                <!-- آیکون -->
                <div class="m-0">
                  <i class="ki-duotone ki-people fs-2hx text-white">
                    <span class="path1"></span>
                    <span class="path2"></span>
                    <span class="path3"></span>
                    <span class="path4"></span>
                    <span class="path5"></span>
                  </i>
                </div>

                <!-- عدد + دکمه در یک خط -->
                <div class="d-flex justify-content-between align-items-center my-7">
                  <span
                    class="fs-lg-3tx fw-bold d-flex justify-content-center mt-1 text-white"
                    style="font-size: 26px !important"
                  >
                    <span data-kt-countup="true" data-kt-countup-value="327">0</span>
                  </span>

                  <a
                    href="./Online-users-report.html"
                    class="btn btn-secondary fw-semibold custom-btn"
                  >
                    مشاهده گزارش
                    <i class="ki-duotone ki-black-left fs-1 text-gray-600"></i>
                  </a>
                </div>

                <!-- متن پایین عدد -->
                <div class="mt-2">
                  <span class="fw-semibold fs-5 text-gray-200">کاربران آنلاین</span>
                </div>
              </div>

              <!--end::Body-->
            </div>
            <!--end::Card widget 2-->
          </div>
          <!--end::Col-->
        </div>
      </div>
      <div class="mb-8 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        <DashboardPortfolioCard
          v-for="card in portfolioCards"
          :key="card.title"
          :title="card.title"
          :description="card.description"
          :image="card.image"
        />
      </div>
      <SectionTitleLineWithButton :icon="mdiChartTimelineVariant" title="Overview" main>
        <BaseButton
          href="https://github.com/justboil/admin-one-vue-tailwind"
          target="_blank"
          :icon="mdiGithub"
          label="Star on GitHub"
          color="contrast"
          rounded-full
          small
        />
      </SectionTitleLineWithButton>

      <div class="mb-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
        <CardBoxWidget
          trend="12%"
          trend-type="up"
          color="text-emerald-500"
          :icon="mdiAccountMultiple"
          :number="512"
          label="Clients"
        />
        <CardBoxWidget
          trend="12%"
          trend-type="down"
          color="text-blue-500"
          :icon="mdiCartOutline"
          :number="7770"
          prefix="$"
          label="Sales"
        />
        <CardBoxWidget
          trend="Overflow"
          trend-type="alert"
          color="text-red-500"
          :icon="mdiChartTimelineVariant"
          :number="256"
          suffix="%"
          label="Performance"
        />
      </div>

      <div class="mb-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div class="flex flex-col justify-between">
          <CardBoxTransaction
            v-for="(transaction, index) in transactionBarItems"
            :key="index"
            :amount="transaction.amount"
            :date="transaction.date"
            :business="transaction.business"
            :type="transaction.type"
            :name="transaction.name"
            :account="transaction.account"
          />
        </div>
        <div class="flex flex-col justify-between">
          <CardBoxClient
            v-for="client in clientBarItems"
            :key="client.id"
            :name="client.name"
            :login="client.login"
            :date="client.created"
            :progress="client.progress"
          />
        </div>
      </div>

      <SectionBannerStarOnGitHub class="mt-6 mb-6" />

      <SectionTitleLineWithButton :icon="mdiChartPie" title="Trends overview">
        <BaseButton :icon="mdiReload" color="whiteDark" @click="fillChartData" />
      </SectionTitleLineWithButton>

      <CardBox class="mb-6">
        <div v-if="chartData">
          <line-chart :data="chartData" class="h-96" />
        </div>
      </CardBox>

      <SectionTitleLineWithButton :icon="mdiAccountMultiple" title="Clients" />

      <NotificationBar color="info" :icon="mdiMonitorCellphone">
        <b>Responsive table.</b> Collapses on mobile
      </NotificationBar>

      <CardBox has-table>
        <TableSampleClients />
      </CardBox>
    </SectionMain>
  </LayoutAuthenticated>
</template>
