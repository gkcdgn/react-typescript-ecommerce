# 🛒 React - E-Commerce Application

## 📌 Project Overview

GD Ticaret, React.js ve TypeScript kullanılarak geliştirilmiş modern bir e-ticaret uygulamasıdır.

Bu projede kullanıcı yönetimi, ürün listeleme, kategori filtreleme, ürün detay görüntüleme, sepet işlemleri ve sipariş yönetimi gibi temel e-ticaret fonksiyonları geliştirilmiştir.

Uygulama içerisinde global state yönetimi için **Redux Toolkit**, kullanıcı arayüzü için **Material UI**, form doğrulama işlemleri için **Formik & Yup**, veri yönetimi için **Axios, REST API ve JSON Server** kullanılmıştır.

---

# 📸 Screenshots


## 🏠 Home Page - Product Listing

<img src="./screenshots/home-page.png" width="800"/>

### Açıklama

Ana sayfada kullanıcılar ürünleri listeleyebilir, ürün bilgilerini görüntüleyebilir ve ürün detay sayfasına ulaşabilir.

Ürünler API üzerinden dinamik olarak çekilmekte ve Redux Toolkit kullanılarak uygulama genelinde yönetilmektedir.

---

## 🔎 Category Filtering

<img src="./screenshots/category-filter.png" width="800"/>

### Açıklama

Kullanıcılar kategori seçeneklerini kullanarak ürünleri filtreleyebilir.

Kategori değişiklikleri API üzerinden gerçekleştirilerek seçilen kategoriye ait ürünler dinamik olarak listelenmektedir.

---

## 📦 Product Detail Page

<img src="./screenshots/product-detail.png" width="800"/>

### Açıklama

Ürün detay sayfasında;

- Ürün görseli
- Ürün açıklaması
- Fiyat bilgisi
- Ürün miktarı

görüntülenmektedir.

Kullanıcı istediği miktarı seçerek ürünü sepete ekleyebilir.

---

## 🔐 Login & Register Page

<img src="./screenshots/login-register.png" width="800"/>

### Açıklama

Kullanıcı giriş ve kayıt işlemleri geliştirilmiştir.

Form doğrulama işlemleri:

- Formik
- Yup

kullanılarak gerçekleştirilmiştir.

Kullanıcı bilgileri JSON Server üzerinde saklanmaktadır.

---

## 🛒 Basket Management

<img src="./screenshots/basket.png" width="800"/>

### Açıklama

Redux Toolkit kullanılarak geliştirilen sepet sistemi ile kullanıcılar:

- Ürün ekleyebilir
- Ürün silebilir
- Ürün adetlerini değiştirebilir
- Toplam sipariş tutarını görüntüleyebilir

Ayrıca kullanıcı bakiyesi kontrol edilerek sipariş tamamlama işlemi gerçekleştirilmektedir.

---

# 🚀 Features

- ✅ Product Listing
- ✅ Product Detail Page
- ✅ Category Filtering
- ✅ Product Search
- ✅ User Registration
- ✅ User Login / Logout
- ✅ Basket Management
- ✅ Order Completion
- ✅ Balance Control
- ✅ LocalStorage Data Persistence
- ✅ Loading Indicator
- ✅ Toast Notifications
- ✅ Responsive Design


# 🛠 Technologies

### Frontend

- React.js
- TypeScript
- Redux Toolkit
- React Router DOM
- Material UI
- Axios
- Formik
- Yup

### Backend / API

- JSON Server
- FakeStore API

### Tools

- Git
- GitHub
- Vite

---

# 📂 Folder Structure

src
