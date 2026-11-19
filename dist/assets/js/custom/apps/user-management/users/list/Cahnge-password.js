"use strict";
var KTUsersAddUser = function () {
    const t = document.getElementById("kt_modal_add_user"),
        e = t.querySelector("#kt_modal_add_user_form"),
        n = new bootstrap.Modal(t);
    return {
        init: function () {
            (() => {
                var o = FormValidation.formValidation(e, {
                    fields: {
                        code_degree: {
                            validators: {
                                notEmpty: { message: "رمز عبور اجباری است!" }
                            }
                        },
                        name_degree: {
                            validators: {
                                notEmpty: { message: "تکرار رمز عبور اجباری است!" }
                            }
                        }
                    },
                    plugins: {
                        trigger: new FormValidation.plugins.Trigger, bootstrap: new FormValidation.plugins.Bootstrap5({
                            rowSelector: ".fv-row", eleInvalidClass: "", eleValidClass: ""
                        })
                    }
                });
                const i = t.querySelector('[data-kt-users-modal-action="submit"]');
                i.addEventListener("click", (t => {
                    t.preventDefault(), o && o.validate().then((function (t) {
                        console.log("validated!"),
                            "Valid" == t ? (i.setAttribute("data-kt-indicator", "on"),
                                i.disabled = !0,
                                setTimeout((function () {
                                    i.removeAttribute("data-kt-indicator"), i.disabled = !1,
                                        Swal.fire({
                                            text: "عملیات با موفقیت انجام شد!",
                                            icon: "success",
                                            buttonsStyling: !1,
                                            confirmButtonText: "باشه!",
                                            customClass: { confirmButton: "btn btn-primary" }
                                        })
                                            .then((function (t) { t.isConfirmed && n.hide() }))
                                }), 2e3)) :
                                Swal.fire({
                                    text: "متاسفانه خطایی رخ داده است!",
                                    icon: "error",
                                    buttonsStyling: !1,
                                    confirmButtonText: "باشه!",
                                    customClass: { confirmButton: "btn btn-primary" }
                                })
                    }))
                })),
                    t.querySelector('[data-kt-users-modal-action="cancel"]').addEventListener("click", (t => {
                        t.preventDefault(),
                            Swal.fire({
                                text: "مطمئنید که میخواهید لغو کنید؟",
                                icon: "warning",
                                showCancelButton: !0,
                                buttonsStyling: !1,
                                confirmButtonText: "بله، لغو شود!",
                                cancelButtonText: "خیر",
                                customClass: {
                                    confirmButton: "btn btn-primary",
                                    cancelButton: "btn btn-active-light"
                                }
                            })
                                .then((function (t) {
                                    t.value ? (e.reset(), n.hide()) : "cancel" === t.dismiss &&
                                        Swal.fire({
                                            text: "عملیات لغو شد!.",
                                            icon: "error",
                                            buttonsStyling: !1,
                                            confirmButtonText: "باشه!",
                                            customClass: { confirmButton: "btn btn-primary" }
                                        })
                                }))
                    })),
                    t.querySelector('[data-kt-users-modal-action="close"]').addEventListener("click",
                        (t => {
                            t.preventDefault(),
                            Swal.fire({
                                text: "مطمئنید که میخواهید لغو کنید؟",
                                icon: "warning",
                                showCancelButton: !0,
                                buttonsStyling: !1,
                                cancelButtonText: "خیر",
                                confirmButtonText: "بله، لغو شود!",
                               
                                customClass: {
                                   
                                    cancelButton: "btn btn-active-light",
                                    confirmButton: "btn btn-primary"
                                }
                            })
                                .then((function (t) {
                                    t.value ? (e.reset(), n.hide()) : "cancel" === t.dismiss &&
                                        Swal.fire({
                                            text: "عملیات لغو شد!",
                                            icon: "error",
                                            buttonsStyling: !1,
                                            confirmButtonText: "باشه!",
                                            customClass: { confirmButton: "btn btn-primary" }
                                        })
                                }))
                        }))
            })()
        }
    }
}(); KTUtil.onDOMContentLoaded((function () { KTUsersAddUser.init() }));


// var KTUsersEdit = function () {
//     const t = document.getElementById("kt_modal_edit"),
//         e = t.querySelector("#kt_modal_edit_form"),
//         n = new bootstrap.Modal(t);
//     return {
//         init: function () {
//             (() => {
//                 var o = FormValidation.formValidation(e, {
//                     fields: {
//                         code_degree: {
//                             validators: {
//                                 notEmpty: { message: "کد نوع دوره اجباری است!" }
//                             }
//                         },
//                         name_degree: {
//                             validators: {
//                                 notEmpty: { message: "نوع دوره اجباری است!" }
//                             }
//                         }
//                     },
//                     plugins: {
//                         trigger: new FormValidation.plugins.Trigger, bootstrap: new FormValidation.plugins.Bootstrap5({
//                             rowSelector: ".fv-row", eleInvalidClass: "", eleValidClass: ""
//                         })
//                     }
//                 });
//                 const i = t.querySelector('[data-kt-users-modal-action="submit"]');
//                 i.addEventListener("click", (t => {
//                     t.preventDefault(), o && o.validate().then((function (t) {
//                         console.log("validated!"),
//                             "Valid" == t ? (i.setAttribute("data-kt-indicator", "on"),
//                                 i.disabled = !0,
//                                 setTimeout((function () {
//                                     i.removeAttribute("data-kt-indicator"), i.disabled = !1,
//                                         Swal.fire({
//                                             text: "عملیات با موفقیت انجام شد!",
//                                             icon: "success",
//                                             buttonsStyling: !1,
//                                             confirmButtonText: "باشه!",
//                                             customClass: { confirmButton: "btn btn-primary" }
//                                         })
//                                             .then((function (t) { t.isConfirmed && n.hide() }))
//                                 }), 2e3)) :
//                                 Swal.fire({
//                                     text: "متاسفانه خطایی رخ داده است!",
//                                     icon: "error",
//                                     buttonsStyling: !1,
//                                     confirmButtonText: "باشه!",
//                                     customClass: { confirmButton: "btn btn-primary" }
//                                 })
//                     }))
//                 })),
//                     t.querySelector('[data-kt-users-modal-action="cancel"]').addEventListener("click", (t => {
//                         t.preventDefault(),
//                             Swal.fire({
//                                 text: "مطمئنید که میخواهید لغو کنید؟",
//                                 icon: "warning",
//                                 showCancelButton: !0,
//                                 buttonsStyling: !1,
//                                 confirmButtonText: "بله، لغو شود!",
//                                 cancelButtonText: "خیر",
//                                 customClass: {
//                                     confirmButton: "btn btn-primary",
//                                     cancelButton: "btn btn-active-light"
//                                 }
//                             })
//                                 .then((function (t) {
//                                     t.value ? (e.reset(), n.hide()) : "cancel" === t.dismiss &&
//                                         Swal.fire({
//                                             text: "عملیات لغو شد!.",
//                                             icon: "error",
//                                             buttonsStyling: !1,
//                                             confirmButtonText: "باشه!",
//                                             customClass: { confirmButton: "btn btn-primary" }
//                                         })
//                                 }))
//                     })),
//                     t.querySelector('[data-kt-users-modal-action="close"]').addEventListener("click",
//                         (t => {
//                             t.preventDefault(),
//                             Swal.fire({
//                                 text: "مطمئنید که میخواهید لغو کنید؟",
//                                 icon: "warning",
//                                 showCancelButton: !0,
//                                 buttonsStyling: !1,
//                                 cancelButtonText: "خیر",
//                                 confirmButtonText: "بله، لغو شود!",
                               
//                                 customClass: {
                                   
//                                     cancelButton: "btn btn-active-light",
//                                     confirmButton: "btn btn-primary"
//                                 }
//                             })
//                                 .then((function (t) {
//                                     t.value ? (e.reset(), n.hide()) : "cancel" === t.dismiss &&
//                                         Swal.fire({
//                                             text: "عملیات لغو شد!",
//                                             icon: "error",
//                                             buttonsStyling: !1,
//                                             confirmButtonText: "باشه!",
//                                             customClass: { confirmButton: "btn btn-primary" }
//                                         })
//                                 }))
//                         }))
//             })()
//         }
//     }
// }(); KTUtil.onDOMContentLoaded((function () { KTUsersEdit.init() }));

