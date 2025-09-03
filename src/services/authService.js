import axios from 'axios';

const API_BASE_URL = 'http://192.168.196.165:8000/api';
const BASE_URL = process.env.REACT_APP_BASE_URL || 'http://192.168.196.165:8000';
// const API_BASE_URL = 'https://kitchplus.velocrea.com/api';
// const BASE_URL =   'https://kitchplus.velocrea.com/';
const authService = {
  // =======================
  // تسجيل المسؤول
  // =======================
  register: async (email, password, password_confirmation) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/Admin/register`, {
        email,
        password,
        password_confirmation,
      }, {
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' }
      });

      if (response.data?.success && response.data.data?.Admin) {
        localStorage.setItem('user_email', email);
        localStorage.setItem('token', response.data.data.token);
        localStorage.setItem('refresh_token', response.data.data.refresh_token);
        localStorage.setItem('adminData', JSON.stringify(response.data.data.Admin));
      }

      return response.data;
    } catch (error) {
      return error.response ? {
        success: false,
        status: error.response.status,
        message: error.response.data.message || 'Registration failed',
        errors: error.response.data.errors || null
      } : { success: false, message: 'Network error. Please try again.' };
    }
  },

  // =======================
  // تسجيل الدخول
  // =======================
  login: async (email, password) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/Admin/login`, { email, password }, {
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' }
      });

      if (response.data?.success && response.data.data?.Admin) {
        localStorage.setItem('user_email', email);
        localStorage.setItem('token', response.data.data.token);
        localStorage.setItem('refresh_token', response.data.data.refresh_token);
        localStorage.setItem('adminData', JSON.stringify(response.data.data.Admin));
      }

      return response.data;
    } catch (error) {
      return error.response ? {
        success: false,
        status: error.response.status,
        message: error.response.data.message || 'Login failed',
        errors: error.response.data.errors || null
      } : { success: false, message: 'Network error. Please try again.' };
    }
  },

  // =======================
  // تسجيل الخروج
  // =======================
  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('refresh_token');
    localStorage.removeItem('user_email');
    localStorage.removeItem('adminData');
    return { success: true, message: 'Logged out successfully' };
  },

  // =======================
  // التحقق من وجود توكن
  // =======================
  isTokenValid: () => !!localStorage.getItem('token'),

  // =======================
  // استرجاع بيانات المسؤول
  // =======================
  getAdminData: () => {
    const adminData = JSON.parse(localStorage.getItem('adminData'));
    return adminData || null;
  },

  // =======================
  // استرجاع ID المسؤول
  // =======================
  getAdminId: () => {
    const adminData = JSON.parse(localStorage.getItem('adminData'));
    return adminData?.id || null;
  },

  // =======================
  // استرجاع التوكن
  // =======================
  getToken: () => localStorage.getItem('token') || null,
  getRefreshToken: () => localStorage.getItem('refresh_token') || null,

  resetPassword: async (email) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/Admin/reset_password`, { email });
      return response.data;
    } catch (error) {
      return error.response
        ? {
          success: false,
          status: error.response.status,
          message: error.response.data.message || 'Reset request failed',
        }
        : { success: false, message: 'Network error. Please try again.' };
    }
  },

  verifyCode: async (email, code) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/Admin/verify`, { email, code });
      return response.data;
    } catch (error) {
      return error.response
        ? {
          success: false,
          status: error.response.status,
          message: error.response.data.message || 'Verification failed',
        }
        : { success: false, message: 'Network error. Please try again.' };
    }
  },

  updatePassword: async ({ email, password, confirmPassword }) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/Admin/updatePassword`, {
        email,
        password,
        password_confirmation: confirmPassword
      });

      return response.data;
    } catch (error) {
      return error.response
        ? {
          success: false,
          status: error.response.status,
          message: error.response.data.message || 'Update failed',
          errors: error.response.data.errors || null
        }
        : { success: false, message: 'Network error. Please try again.' };
    }
  },

  googleLogin: async (googleAccessToken) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/Admin/google-login`, {
        token: googleAccessToken,
      }, {
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        }
      });

      return response.data;
    } catch (error) {
      if (error.response) {
        return {
          success: false,
          status: error.response.status,
          message: error.response.data.message || 'Google login failed',
        };
      }
      return {
        success: false,
        message: 'Network error. Please try again.'
      };
    }
  },

  createNewRestaurant: async (restaurantData) => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        return { success: false, message: 'No token found' };
      }

      const hasFile = restaurantData.logo instanceof File;

      if (hasFile) {
        const fd = new FormData();
        for (const key in restaurantData) {
          const value = restaurantData[key];
          if (value === null || value === undefined) continue;

          if (key === 'logo') {
            fd.append('logo', value);
            continue;
          }

          if (typeof value === 'boolean') {
            // أرسل 1/0 أو "true"/"false" حسب ما يقبله الـ backend. Laravel يقبل "true"/"false" و "1"/"0".
            fd.append(key, value ? '1' : '0');
          } else if (typeof value === 'object') {
            // إذا يحتوي على مصفوفة أو كائن — حوله لـ JSON
            fd.append(key, JSON.stringify(value));
          } else {
            fd.append(key, String(value));
          }
        }

        // خيار: لعرض ما سترسله (debug)
        // for (let pair of fd.entries()) console.log(pair[0], pair[1]);

        const response = await axios.post(`${API_BASE_URL}/restaurants`, fd, {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: 'application/json',
            // 'Content-Type': 'multipart/form-data'
          }
        });

        return response.data;
      } else {
        // لا يوجد ملف → أرسل JSON طبيعي (booleans تبقى boolean)
        const response = await axios.post(`${API_BASE_URL}/restaurants`, restaurantData, {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: 'application/json',
            'Content-Type': 'application/json'
          }
        });
        return response.data;
      }

    } catch (error) {
      if (error.response) {
        return {
          success: false,
          status: error.response.status,
          message: error.response.data.message || 'Creation failed',
          errors: error.response.data.errors || null
        };
      }
      return { success: false, message: 'Network error. Please try again.' };
    }
  },

  cuisineTypes: async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        return { success: false, message: 'No token found' };
      }

      const response = await axios.get(`${API_BASE_URL}/restaurants/getCusineTypes`, {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: 'application/json',
        },
      });

      const cuisines = response?.data?.data?.data || [];
      return cuisines;
    } catch (error) {
      console.error('Error fetching cuisine types:', error);
      return [];
    }
  },

  registerWaiter: async (waiterData) => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        return { success: false, message: 'No token found' };
      }

      const response = await axios.post(
        `${API_BASE_URL}/Admin/registerWaiter`,
        waiterData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
        }
      );

      return response.data;

    } catch (error) {
      if (error.response) {
        // تفاصيل الأخطاء إن وجدت
        const detailedErrors = error.response.data.errors || null;
        const message = error.response.data.message || 'Failed to register waiter';

        return {
          success: false,
          status: error.response.status,
          message: message,
          errors: detailedErrors,
        };
      }
      return {
        success: false,
        message: 'Network error. Please try again.',
      };
    }
  },

  registerCooker: async (cookerData) => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        return { success: false, message: 'No token found' };
      }

      const response = await axios.post(
        `${API_BASE_URL}/Admin/registerCooker`,
        cookerData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
        }
      );

      return response.data;

    } catch (error) {
      if (error.response) {
        const detailedErrors = error.response.data.errors || null;
        const message = error.response.data.message || 'Failed to register cooker';

        return {
          success: false,
          status: error.response.status,
          message: message,
          errors: detailedErrors,
        };
      }
      return {
        success: false,
        message: 'Network error. Please try again.',
      };
    }
  },
  registerAccountant: async (accountantData) => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        return { success: false, message: 'No token found' };
      }

      const response = await axios.post(
        `${API_BASE_URL}/Admin/registerAccountant`,
        accountantData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
        }
      );

      return response.data;

    } catch (error) {
      if (error.response) {
        const detailedErrors = error.response.data.errors || null;
        const message = error.response.data.message || 'Failed to register accountant';

        return {
          success: false,
          status: error.response.status,
          message: message,
          errors: detailedErrors,
        };
      }
      return {
        success: false,
        message: 'Network error. Please try again.',
      };
    }
  },

  getAllWaiters: async (restaurantId) => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        return { success: false, message: "No token found" };
      }

      const response = await axios.get(
        `${API_BASE_URL}/admin/show_all_waiters/${restaurantId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
        }
      );

      return response.data;
      /*
        مثال الاستجابة:
        {
          "waiters": [
            { "id": 1, "name": "hussain", "email": "gjhu@gmail.com", "shift_type": "morning", "active": 0 },
            { "id": 2, "name": "hussain", "email": "gjhu11@gmail.com", "shift_type": "morning", "active": 0 }
          ]
        }
      */

    } catch (error) {
      if (error.response) {
        const message =
          error.response.data.message || "Failed to fetch waiters";
        return {
          success: false,
          status: error.response.status,
          message: message,
        };
      }
      return {
        success: false,
        message: "Network error. Please try again.",
      };
    }
  },

  deleteWaiter: async (waiterId) => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        return { message: 'No token found' };
      }

      const response = await axios.delete(
        `${API_BASE_URL}/admin/delete_waiter/${waiterId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: 'application/json',
          },
        }
      );

      // هنا نرجع الرسالة مباشرة مثل ما أرسلها السيرفر
      return { message: response.data.message };

    } catch (error) {
      if (error.response) {
        return {
          message: error.response.data.message || 'Failed to delete waiter',
          status: error.response.status,
        };
      }
      return {
        message: 'Network error. Please try again.',
      };
    }
  },

  getWaiterById: async (waiterId) => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        return { success: false, message: "No token found" };
      }

      const response = await axios.get(
        `${API_BASE_URL}/admin/show_waiter/${waiterId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
        }
      );

      return response.data; // هترجع { waiter: { ... } }
    } catch (error) {
      if (error.response) {
        return {
          success: false,
          status: error.response.status,
          message: error.response.data.message || "Failed to fetch waiter",
        };
      }
      return { success: false, message: "Network error. Please try again." };
    }
  },
  // ✅ إحضار كل الطباخين لمطعم محدد
  getAllCookers: async (restaurantId) => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        return { success: false, message: "No token found" };
      }

      const response = await axios.get(
        `${API_BASE_URL}/admin/show_all_cookers/${restaurantId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
        }
      );

      return response.data;
      /*
        مثال استجابة متوقعة:
        {
          "cookers": [
            { "id": 1, "name": "Ali", "email": "ali@gmail.com", "shift_type": "evening", "active": 1 },
            { "id": 2, "name": "Sara", "email": "sara@gmail.com", "shift_type": "morning", "active": 0 }
          ]
        }
      */

    } catch (error) {
      if (error.response) {
        const message =
          error.response.data.message || "Failed to fetch cookers";
        return {
          success: false,
          status: error.response.status,
          message: message,
        };
      }
      return {
        success: false,
        message: "Network error. Please try again.",
      };
    }
  },

  // ✅ حذف طباخ
  deleteCooker: async (cookerId) => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        return { message: 'No token found' };
      }

      const response = await axios.delete(
        `${API_BASE_URL}/admin/delete_cooker/${cookerId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: 'application/json',
          },
        }
      );

      // نرجع الرسالة مثل ما يرسلها السيرفر
      return { message: response.data.message };

    } catch (error) {
      if (error.response) {
        return {
          message: error.response.data.message || 'Failed to delete cooker',
          status: error.response.status,
        };
      }
      return {
        message: 'Network error. Please try again.',
      };
    }
  },

  // ✅ إحضار تفاصيل طباخ محدد
  getCookerById: async (cookerId) => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        return { success: false, message: "No token found" };
      }

      const response = await axios.get(
        `${API_BASE_URL}/admin/show_cooker/${cookerId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
        }
      );

      return response.data; // { cooker: { ... } }

    } catch (error) {
      if (error.response) {
        return {
          success: false,
          status: error.response.status,
          message: error.response.data.message || "Failed to fetch cooker",
        };
      }
      return { success: false, message: "Network error. Please try again." };
    }
  },

  // ✅ إحضار كل المحاسبين لمطعم محدد
  getAllAccountants: async (restaurantId) => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        return { success: false, message: "No token found" };
      }

      const response = await axios.get(
        `${API_BASE_URL}/admin/show_all_accountants/${restaurantId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
        }
      );

      return response.data;
      /*
        مثال استجابة متوقعة:
        {
          "accountants": [
            { "id": 1, "name": "Ahmed", "email": "ahmed@gmail.com", "active": 1 },
            { "id": 2, "name": "Lina", "email": "lina@gmail.com", "active": 0 }
          ]
        }
      */

    } catch (error) {
      if (error.response) {
        const message =
          error.response.data.message || "Failed to fetch accountants";
        return {
          success: false,
          status: error.response.status,
          message: message,
        };
      }
      return {
        success: false,
        message: "Network error. Please try again.",
      };
    }
  },

  // ✅ حذف محاسب
  deleteAccountant: async (accountantId) => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        return { message: 'No token found' };
      }

      const response = await axios.delete(
        `${API_BASE_URL}/admin/delete_accountant/${accountantId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: 'application/json',
          },
        }
      );

      return { message: response.data.message };

    } catch (error) {
      if (error.response) {
        return {
          message: error.response.data.message || 'Failed to delete accountant',
          status: error.response.status,
        };
      }
      return {
        message: 'Network error. Please try again.',
      };
    }
  },

  // ✅ إحضار تفاصيل محاسب محدد
  getAccountantById: async (accountantId) => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        return { success: false, message: "No token found" };
      }

      const response = await axios.get(
        `${API_BASE_URL}/admin/show_accountant/${accountantId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
        }
      );

      return response.data; // { accountant: { ... } }

    } catch (error) {
      if (error.response) {
        return {
          success: false,
          status: error.response.status,
          message: error.response.data.message || "Failed to fetch accountant",
        };
      }
      return { success: false, message: "Network error. Please try again." };
    }
  },
  
  toggleAccountStatus: async (email, model) => {
    try {
      const token = localStorage.getItem('token'); // جلب التوكن
      if (!token) {
        throw new Error("No token found. Please log in.");
      }

      const response = await axios.post(
        `${API_BASE_URL}/Admin/active`,
        { email, model },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        }
      );
      return response.data;
    } catch (error) {
      console.error("Toggle account error:", error);
      throw error;
    }
  },


  // =====================
  // دالة  لتحويل مسار الصور
  // =====================
processImages: (items, imagePathKey = 'image', defaultImage = '/images/default.png') => {
  return items.map(item => {
    let imageUrl = defaultImage;

    // دعم المسارات المتداخلة مثل visual_identity.logo_url
    const pathParts = imagePathKey.split('.');
    let value = item;
    for (let key of pathParts) {
      if (value && value[key] !== undefined && value[key] !== null) {
        value = value[key];
      } else {
        value = null;
        break;
      }
    }

    if (value) {
      // إذا القيمة تبدأ بـ "http" اعتبرها رابط كامل ولا تضف BASE_URL
      if (value.startsWith('http://') || value.startsWith('https://')) {
        imageUrl = value;
      } else {
        // أضف BASE_URL مع "storage" إذا لم يكن رابط كامل
        imageUrl = `${BASE_URL}/storage/${value}`;
      }
    }

    return {
      ...item,
      image_url: imageUrl
    };
  });
},

  getCategories: async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) return { success: false, message: 'No token found' };

      const response = await axios.get(`${API_BASE_URL}/CategoryS/read_CS`, {
        headers: { Authorization: `Bearer ${token}`, Accept: 'application/json' },
      });

      if (response.data?.data) {
        const categories = authService.processImages(response.data.data, 'image');
        return { success: true, data: categories };
      }

      return { success: false, message: 'No data found' };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Network error. Please try again.'
      };
    }
  },

  getCountries: async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        return { success: false, message: 'No token found' };
      }

      const response = await axios.get(`${API_BASE_URL}/restaurants/getCountries`, {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: 'application/json',
        },
      });

      if (response.data.status) {
        // لاحظ: البيانات داخل data.data
        const countries = response.data.data.data.map((country) => ({
          id: country.id,
          name: country.name,
        }));
        return { success: true, data: countries };
      }

      return { success: false, message: 'Failed to fetch countries' };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Network error. Please try again.',
      };
    }
  },

  isTokenValid: () => {
    return !!localStorage.getItem('token');
  },

  // createCart: async (cartData) => {
  //   if (!authService.isTokenValid()) {
  //     return { success: false, message: 'Invalid token. Please login again.' };
  //   }

  //   try {
  //     const token = localStorage.getItem('token');
  //     const response = await axios.post(`${API_BASE_URL}/Cart_Supplier/carts`, cartData, {
  //       headers: {
  //         Authorization: `Bearer ${token}`,
  //         Accept: 'application/json',
  //         'Content-Type': 'application/json',
  //       },
  //     });

  //     if (response.data) {
  //       return { success: true, data: response.data.data };
  //     }

  //     return { success: false, message: 'Failed to create cart' };
  //   } catch (error) {
  //     console.error('Full error response from server:', error.response?.data);
  //     return {
  //       success: false,
  //       status: error.response?.status || null,
  //       message: error.response?.data?.message || 'Unknown error',
  //       errors: error.response?.data?.errors || null
  //     };
  //   }
  // },


  getCart: async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return { success: false, message: "No token found" };

      const response = await axios.get(`${API_BASE_URL}/Cart_Supplier/carts`, {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
        },
      });

      if (response.data && response.data.data) {
        return { success: true, data: response.data.data };
      }

      return { success: false, message: "No cart data found" };
    } catch (error) {
      console.error("Error fetching cart:", error);
      return {
        success: false,
        status: error.response?.status || null,
        message: error.response?.data?.message || "Network error. Please try again.",
      };
    }
  },

  getCartById: async (cartId) => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return { success: false, message: "No token found" };

      const response = await axios.get(`${API_BASE_URL}/Cart_Supplier/carts/${cartId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
        },
      });

      if (response.data && response.data.data) {
        return { success: true, data: response.data.data };
      }

      return { success: false, message: "No cart data found" };
    } catch (error) {
      console.error("Error fetching cart by ID:", error);
      return {
        success: false,
        status: error.response?.status || null,
        message: error.response?.data?.message || "Network error. Please try again.",
      };
    }
  },

  updateCart: async (cartId, cartData) => {
    try {
      const token = localStorage.getItem('token');
      if (!token) return { success: false, message: 'No token found' };

      const response = await axios.put(`${API_BASE_URL}/Cart_Supplier/carts/${cartId}`, cartData, {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
      });

      if (response.data && response.data.data) {
        return { success: true, data: response.data.data };
      }

      return { success: false, message: 'Failed to update cart' };

    } catch (error) {
      console.error('Error updating cart:', error);
      return {
        success: false,
        status: error.response?.status || null,
        message: error.response?.data?.message || 'Network error. Please try again.',
        errors: error.response?.data?.errors || null,
      };
    }
  },

  deleteCart: async (cartId) => {
    try {
      const token = localStorage.getItem('token');
      if (!token) return { success: false, message: 'No token found' };

      const response = await axios.delete(`${API_BASE_URL}/Cart_Supplier/carts/${cartId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: 'application/json',
        },
      });

      return response.data;
    } catch (error) {
      console.error('Error deleting cart:', error);
      return {
        success: false,
        status: error.response?.status || null,
        message: error.response?.data?.message || 'Network error. Please try again.',
      };
    }
  },

  addCategory: async (categoryData) => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.post(
        `${API_BASE_URL}/admin/add_category`,
        categoryData,
        {
          headers: {
            Authorization: token ? `Bearer ${token}` : "",
            Accept: "application/json",
            "Content-Type": "application/json",
          },
        }
      );
      return response.data;
    } catch (error) {
      console.error("❌ Error adding category:", error);
      throw error.response?.data || { message: "Something went wrong" };
    }
  },

  updateCategory: async (categoryId, categoryData) => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.put(
        `${API_BASE_URL}/admin/update_category/${categoryId}`,
        categoryData,
        {
          headers: {
            Authorization: token ? `Bearer ${token}` : "",
            Accept: "application/json",
            "Content-Type": "application/json",
          },
        }
      );
      return response.data; // { message: "category updated successfully", category: {...} }
    } catch (error) {
      console.error("❌ Error updating category:", error);
      throw error.response?.data || { message: "Something went wrong" };
    }
  },

  deleteCategory: async (categoryId) => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.delete(
        `${API_BASE_URL}/admin/delete_category/${categoryId}`,
        {
          headers: {
            Authorization: token ? `Bearer ${token}` : "",
            Accept: "application/json",
          },
        }
      );
      return response.data; // { message: "category deleted successfully" }
    } catch (error) {
      console.error("❌ Error deleting category:", error);
      throw error.response?.data || { message: "Something went wrong" };
    }
  },

  getCategoriesByRestaurant: async (restaurantId) => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return { success: false, message: "No token found" };

      const response = await axios.get(
        `${API_BASE_URL}/admin/all_categories/${restaurantId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
        }
      );

      if (response.data?.categories) {
        return { success: true, data: response.data.categories };
      }

      return { success: false, message: "No categories found" };
    } catch (error) {
      console.error("❌ Error fetching categories:", error);
      return {
        success: false,
        status: error.response?.status || null,
        message: error.response?.data?.message || "Network error. Please try again.",
      };
    }
  },

  getMealsByCategory: async (restaurantId, categoryId, page = 1) => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return { success: false, message: "No token found", data: [], pagination: null };

      // ✅ شيل restaurantId من الـ URL
      const response = await axios.get(
        `${API_BASE_URL}/admin/category_meals/${categoryId}?page=${page}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
        }
      );

      const mealsData = response.data?.data?.category?.meals?.data || [];
      const meta = response.data?.data?.category?.meals?.meta || {};

      const meals = mealsData.map(meal => ({
        id: meal.id,
        category_id: meal.category_id,
        restaurant_id: meal.restaurant_id,
        name: meal.name,
        description: meal.description || [],
        additions: meal.additions || [],
        price: meal.price,
        photo: meal.photo || "/images/default-product.png",
        created_at: meal.created_at,
        updated_at: meal.updated_at,
      }));

      return {
        success: true,
        data: meals,
        pagination: {
          current_page: meta.current_page || 1,
          per_page: meta.per_page || meals.length,
          total: meta.total || meals.length,
          last_page: meta.last_page || 1,
        },
      };
    } catch (error) {
      console.error("❌ Error fetching category meals:", error);
      return { success: false, message: "Failed to fetch meals", data: [], pagination: null };
    }
  },

  getAllMealsByRestaurant: async (restaurantId, page = 1) => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return { success: false, message: "No token found" };

      const response = await axios.get(
        `${API_BASE_URL}/admin/all_meals/${restaurantId}?page=${page}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
        }
      );

      const mealsData = response.data.meals?.data || [];

      // تحويل كل وجبة بحيث تحتوي على الحقل photo مباشرة
      const meals = mealsData.map((meal) => ({
        id: meal.id,
        category_id: meal.category_id,
        restaurant_id: meal.restaurant_id,
        name: meal.name,
        description: meal.description || [],
        additions: meal.additions || [],
        price: meal.price,
        photo: meal.photo || "/images/default-product.png",
        created_at: meal.created_at,
        updated_at: meal.updated_at,
      }));

      return {
        success: true,
        data: meals,
        pagination: {
          current_page: response.data.meals.current_page,
          per_page: response.data.meals.per_page,
          total: response.data.meals.total,
          last_page: response.data.meals.last_page,
          next_page_url: response.data.meals.next_page_url,
          prev_page_url: response.data.meals.prev_page_url,
        },
      };
    } catch (error) {
      console.error("❌ Error fetching meals:", error);
      return {
        success: false,
        status: error.response?.status || null,
        message:
          error.response?.data?.message || "Network error. Please try again.",
      };
    }
  },

  addMeal: async (mealData) => {
    try {
      const token = localStorage.getItem("token");
      const formData = new FormData();

      Object.keys(mealData).forEach(key => {
        const value = mealData[key];
        if (Array.isArray(value)) {
          value.forEach((item, idx) => formData.append(`${key}[${idx}]`, item));
        } else if (key === 'photo' && value) {
          formData.append('photo', value);
        } else if (value !== undefined && value !== null) {
          formData.append(key, value);
        }
      });

      const response = await axios.post(`${API_BASE_URL}/admin/add_meal`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
          Authorization: token ? `Bearer ${token}` : "",
          Accept: "application/json",
        },
      });

      // التأكد أن دائمًا هناك message
      return {
        message: response.data?.message || "Meal added successfully",
        data: response.data?.data || null,
      };
    } catch (error) {
      console.error("❌ Error adding meal:", error);
      return {
        message: error.response?.data?.message || "Something went wrong",
        data: null,
      };
    }
  }
  ,

  updateMeal: async (mealId, data) => {
    const token = localStorage.getItem("token");
    if (!token) throw { message: "No token found. Please login." };

    const formData = new FormData();
    formData.append("name", data.name);
    formData.append("category_id", data.category_id);
    formData.append("restaurant_id", data.restaurant_id);

    // إضافة الوصف فقط مرة واحدة
    (data.description || []).forEach((d) => formData.append('description[]', d));

    // إضافة الإضافات
    (data.additions || []).forEach((a) => formData.append('additions[]', a));

    formData.append("price", data.price);

    // إضافة الصور إذا كانت موجودة
    (data.photo || []).forEach((file) => formData.append("photo", file));

    const res = await axios.post(
      `${API_BASE_URL}/admin/update_meal/${mealId}`,
      formData,
      {
        headers: {
          // لا تضف Content-Type هنا!
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
        },
      }
    );
    return res.data;
  },
  deleteMeal: async (mealId, restaurantId, categoryId) => {
    try {
      const token = localStorage.getItem("token");
      if (!token) throw { message: "No token found. Please login." };

      const formData = new FormData();
      formData.append("_method", "DELETE");   // محاكاة طلب DELETE
      formData.append("id", mealId);
      formData.append("restaurant_id", restaurantId);
      formData.append("category_id", categoryId);

      const response = await axios.post(
        `${API_BASE_URL}/admin/delete_meal/${mealId}`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
        }
      );

      return response.data;
    } catch (err) {
      console.error("Error deleting meal:", err);
      throw err.response?.data || { message: "Failed to delete meal." };
    }
  },


  // 📌 جلب جميع الطاولات لمطعم معيّن
  getTablesByRestaurant: async (restaurantId, page = 1) => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return { success: false, message: "No token found", data: [] };

      const response = await axios.get(
        `${API_BASE_URL}/table/${restaurantId}?page=${page}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
        }
      );

      const tablesData = response.data?.data?.data || [];
      const meta = response.data?.data || {};

      return {
        success: true,
        data: tablesData,
        pagination: {
          current_page: meta.current_page || 1,
          per_page: meta.per_page || tablesData.length,
          total: meta.total || tablesData.length,
          last_page: meta.last_page || 1,
        },
      };
    } catch (error) {
      console.error("❌ Error fetching tables:", error);
      return {
        success: false,
        status: error.response?.status || null,
        message:
          error.response?.data?.message || "Network error. Please try again.",
        data: [],
        pagination: null,
      };
    }
  },
  // 📌 إضافة طاولة جديدة
  addTable: async (tableData) => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return { success: false, message: "No token found" };

      const response = await axios.post(
        `${API_BASE_URL}/table`,
        tableData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
            "Content-Type": "application/json",
          },
        }
      );

      return {
        success: response.data?.success || false,
        message: response.data?.message || "Table created successfully",
        data: response.data?.data || null,
      };
    } catch (error) {
      console.error("❌ Error adding table:", error);
      return {
        success: false,
        status: error.response?.status || null,
        message: error.response?.data?.message || "Something went wrong",
        errors: error.response?.data?.errors || null,
      };
    }
  },
  deleteTable: async (tableId) => {
    try {
      const token = localStorage.getItem("token"); // إذا تستخدم توكن
      const response = await axios.delete(`${API_BASE_URL}/table/${tableId}`, {
        headers: {
          Authorization: token ? `Bearer ${token}` : "",
          "Content-Type": "application/json",
        },
      });
      return { success: true, data: response.data };
    } catch (error) {
      console.error("❌ Error deleting table:", error);
      return { success: false, message: error.response?.data || error.message };
    }
  },

  createRestaurantProfile: async (restaurantId, profileData) => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        return { success: false, message: "No token found" };
      }

      // نتأكد من وجود id
      if (!restaurantId) {
        return { success: false, message: "Restaurant ID is required" };
      }

      // هل يوجد ملف (مثلاً logo)؟
      const hasFile = profileData.logo instanceof File;

      if (hasFile) {
        const fd = new FormData();
        for (const key in profileData) {
          const value = profileData[key];
          if (value === null || value === undefined) continue;

          if (key === "logo") {
            fd.append("logo", value);
            continue;
          }

          if (typeof value === "boolean") {
            fd.append(key, value ? "1" : "0");
          } else if (typeof value === "object") {
            fd.append(key, JSON.stringify(value));
          } else {
            fd.append(key, String(value));
          }
        }

        const response = await axios.post(
          `${API_BASE_URL}/restaurants/${restaurantId}/profile`,
          fd,
          {
            headers: {
              Authorization: `Bearer ${token}`,
              Accept: "application/json",
              // axios يضبط Content-Type أوتوماتيك مع FormData
            },
          }
        );

        return { success: true, data: response.data };
      } else {
        // لا يوجد ملف → إرسال JSON طبيعي
        const response = await axios.post(
          `${API_BASE_URL}/restaurants/${restaurantId}/profile`,
          profileData,
          {
            headers: {
              Authorization: `Bearer ${token}`,
              Accept: "application/json",
              "Content-Type": "application/json",
            },
          }
        );
        return { success: true, data: response.data };
      }
    } catch (error) {
      if (error.response) {
        return {
          success: false,
          status: error.response.status,
          message: error.response.data.message || "Profile creation failed",
          errors: error.response.data.errors || null,
        };
      }
      return { success: false, message: "Network error. Please try again." };
    }
  },
// دالة لجلب بيانات ملف المطعم
 getRestaurantProfile: async(restaurantId)=> {
  try {
    const response = await fetch( `${API_BASE_URL}/restaurants/${restaurantId}/profile`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        // إضافة Authorization هنا إذا كان مطلوبًا
        // 'Authorization': 'Bearer YOUR_TOKEN'
      }
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data; // ترجع البيانات كاملة كما في المثال
  } catch (error) {
    console.error("Error fetching restaurant profile:", error);
    return null;
  }
},
updateRestaurantProfile: async (restaurantId, profileData) => {
  try {
    const token = localStorage.getItem("token");
    if (!token) return { success: false, message: "No token found" };
    if (!restaurantId) return { success: false, message: "Restaurant ID is required" };

    const hasFile = profileData.logo instanceof File;

    if (hasFile) {
      const fd = new FormData();
      for (const key in profileData) {
        const value = profileData[key];
        if (value === null || value === undefined) continue;

        if (key === "logo") {
          fd.append("logo", value);
          continue;
        }

        if (typeof value === "object") {
          fd.append(key, JSON.stringify(value));
        } else {
          fd.append(key, String(value));
        }
      }

      const response = await axios.put(
        `${API_BASE_URL}/restaurants/${restaurantId}/profile`,
        fd,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
        }
      );
      return { success: true, data: response.data };
    } else {
      const response = await axios.put(
        `${API_BASE_URL}/restaurants/${restaurantId}/profile`,
        profileData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
            "Content-Type": "application/json",
          },
        }
      );
      return { success: true, data: response.data };
    }
  } catch (error) {
    if (error.response) {
      return {
        success: false,
        status: error.response.status,
        message: error.response.data.message || "Profile update failed",
        errors: error.response.data.errors || null,
      };
    }
    return { success: false, message: "Network error. Please try again." };
  }
},
// 📌 جلب إحصائيات الحجوزات لمطعم معيّن حسب الفترة
 getReservationStatistics: async (restaurantId, period = "daily", date = null) => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return { success: false, message: "No token found", data: [] };
      if (!restaurantId) return { success: false, message: "Restaurant ID is required", data: [] };

      // التاريخ الافتراضي: اليوم الحالي
      const selectedDate = date || new Date().toISOString().split('T')[0]; // YYYY-MM-DD

      const response = await axios.get(
        `${API_BASE_URL}/admin/reservation_statistics/${restaurantId}`,
        {
          params: { period, date: selectedDate }, // إرسال period و date كـ query params
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
        }
      );

      const statsData = response.data?.data || [];

      return {
        success: response.data?.success || false,
        data: statsData,
      };
    } catch (error) {
      console.error("❌ Error fetching reservation statistics:", error);
      return {
        success: false,
        status: error.response?.status || null,
        message: error.response?.data?.message || "Network error. Please try again.",
        data: [],
      };
    }
  },
 getOrderStatistics: async (restaurantId, period = "daily", date = null) => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return { success: false, message: "No token found", data: [] };
      if (!restaurantId) return { success: false, message: "Restaurant ID is required", data: [] };

      // التاريخ الافتراضي: اليوم الحالي
      const selectedDate = date || new Date().toISOString().split('T')[0]; // YYYY-MM-DD

      const response = await axios.get(
        `${API_BASE_URL}/admin/order_statistics/${restaurantId}`,
        {
          params: { period, date: selectedDate }, // إرسال period و date كـ query params
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
        }
      );

      const statsData = response.data?.data || [];

      return {
        success: response.data?.success || false,
        data: statsData,
      };
    } catch (error) {
      console.error("❌ Error fetching reservation statistics:", error);
      return {
        success: false,
        status: error.response?.status || null,
        message: error.response?.data?.message || "Network error. Please try again.",
        data: [],
      };
    }
  },
 getBillStatistics: async (restaurantId, period = "daily", date = null) => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return { success: false, message: "No token found", data: [] };
      if (!restaurantId) return { success: false, message: "Restaurant ID is required", data: [] };

      // التاريخ الافتراضي: اليوم الحالي
      const selectedDate = date || new Date().toISOString().split('T')[0]; // YYYY-MM-DD

      const response = await axios.get(
        `${API_BASE_URL}/admin/bill_statistics/${restaurantId}`,
        {
          params: { period, date: selectedDate }, // إرسال period و date كـ query params
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
        }
      );

      const statsData = response.data?.data || [];

      return {
        success: response.data?.success || false,
        data: statsData,
      };
    } catch (error) {
      console.error("❌ Error fetching reservation statistics:", error);
      return {
        success: false,
        status: error.response?.status || null,
        message: error.response?.data?.message || "Network error. Please try again.",
        data: [],
      };
    }
  },
// 📌 جلب نسبة الإشغال (Occupancy Rate) لمطعم معيّن حسب الفترة
getOccupancyRate: async (restaurantId, period = "daily", date = null) => {
  try {
    const token = localStorage.getItem("token");
    if (!token) return { success: false, message: "No token found", data: null };
    if (!restaurantId) return { success: false, message: "Restaurant ID is required", data: null };

    // التاريخ الافتراضي: اليوم الحالي
    const selectedDate = date || new Date().toISOString().split('T')[0]; // YYYY-MM-DD

    const response = await axios.get(
      `${API_BASE_URL}/admin/occupancy_rate/${restaurantId}`,
      {
        params: { period, date: selectedDate }, // period و date كـ query params
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
        },
      }
    );

    const occupancyRate = response.data?.occupancy_rate || "0%";

    return {
      success: response.data?.success || false,
      period: response.data?.period || period,
      date: response.data?.date || selectedDate,
      data: occupancyRate,
    };
  } catch (error) {
    console.error("❌ Error fetching occupancy rate:", error);
    return {
      success: false,
      status: error.response?.status || null,
      message: error.response?.data?.message || "Network error. Please try again.",
      data: null,
    };
  }
},

  getRestaurants: async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) return { success: false, message: 'No token found' };

      const response = await axios.get(`${API_BASE_URL}/restaurants/allresturant`, {
        headers: { Authorization: `Bearer ${token}`, Accept: 'application/json' },
      });

      if (response.data.success && response.data.data?.data) {
        // استخدم الدالة الموحدة لتحويل الصور
        const restaurants = authService.processImages(response.data.data.data, 'visual_identity.logo_url', '/images/default-restaurant.png');
        return { success: true, data: restaurants };
      }

      return { success: false, message: 'No data found' };
    } catch (error) {
      console.error('Error fetching restaurants:', error);
      return {
        success: false,
        status: error.response?.status || null,
        message: error.response?.data?.message || 'Network error. Please try again.'
      };
    }
  },


getRestaurantById: async (restaurantId) => {
  try {
    const token = localStorage.getItem("token");
    if (!token) return { success: false, message: "No token found" };

    const response = await axios.get(`${API_BASE_URL}/restaurants/${restaurantId}`, {
      headers: { Authorization: `Bearer ${token}`, Accept: "application/json" },
    });

    if (response.data.success && response.data.data) {
      const restaurant = response.data.data;

      // تأكد من تعريف BASE_URL في أعلى الملف
      const processed = authService.processImages(
        [restaurant],
        'visual_identity.logo_url',
        '/images/default-restaurant.png'
      );

      return { success: true, data: processed[0] };
    }

    return { success: false, message: "No data found" };
  } catch (error) {
    if (error.response) {
      return {
        success: false,
        status: error.response.status,
        message: error.response.data.message || "Failed to fetch restaurant",
      };
    }
    return { success: false, message: "Network error. Please try again." };
  }
},

// /////////////////////////////////////////////////////////
// /////////////////////////////////////////////////////////
// /////////////////////////////////////////////////////////
// /////////////////////////////////////////////////////////








  getAllCategory: async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return { success: false, message: "No token found", data: [], pagination: null };

      const response = await axios.get(
        `${API_BASE_URL}/CategoryS/read_CS`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
        }
      );

      // const CatSData = response.data?.data?.category?.CatS?.data || [];
      const CatSData = response.data?.data || [];
      const meta = response.data?.data?.category?.CatS?.meta || {};

      const CatS = CatSData.map(Category => ({
        id: Category.id,
        name: Category.name,
        icon: Category.image,
      }));

      return {
        success: true,
        data: CatS
      };
    } catch (error) {
      console.error("❌ Error fetching category meals:", error);
      return { success: false, message: "Failed to fetch meals", data: [], pagination: null };
    }
  },


  getAllProduct: async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return { success: false, message: "No token found", data: [], pagination: null };

      const response = await axios.get(
        `${API_BASE_URL}/ProductS/read_PS`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
        }
      );

      const Product = response.data?.data || [];
      const meta = response.data?.data?.category?.CatS?.meta || {};

      const Pro = Product.map(product => ({
        id:       product.id,
        name:     product.name,
        category: product.supplier_category_id,
        price:    product.price,
        unit:     "Kg",
        image:    product.image,
      }));

      return {
        success: true,
        data: Pro
      };
    } catch (error) {
      console.error("Error fetching category meals:", error);
      return { success: false, message: "Failed to fetch meals", data: [], pagination: null };
    }
  },




createCart: async (cartData) => {
  try {
    const token = localStorage.getItem("token");
    if (!token) return { success: false, message: "No token found", data: null };

    const response = await axios.post(
      `${API_BASE_URL}/Cart_Supplier/carts`, 
      cartData,                     
      {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
          "Content-Type": "application/json",
        },
      }
    );

    return {
      success: true,
      data: response.data?.data || null,
    };
  } catch (error) {
    console.error("Error creating cart:", error);
    return { success: false, message: "Failed to create cart", data: null };
  }
},



getProductsByCategory: async (categoryId, page = 1) => {
  try {
    const token = localStorage.getItem("token");
    if (!token)
      return {
        success: false,
        message: "No token found",
        data: [],
        pagination: null,
      };

    const response = await axios.get(
      `${API_BASE_URL}/ProductS/getproductsbycategory/${categoryId}?page=${page}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
        },
      }
    );

    const productsData = response.data?.data || [];
    const meta = response.data?.meta || {};

    const products = productsData.map((product) => ({
      id: product.id,
      name: product.name,
      price: product.price,
      category_id: product.supplier_category_id,
      image: product.image
        // ? `${API_BASE_URL}/${product.image}`
        || "/images/default-product.png",
      created_at: product.created_at,
      updated_at: product.updated_at,
    }));

    return {
      success: true,
      data: products,
      pagination: {
        current_page: meta.current_page || 1,
        per_page: meta.per_page || products.length,
        total: meta.total || products.length,
        last_page: meta.last_page || 1,
      },
    };
  } catch (error) {
    console.error("Error fetching products by category:", error);
    return {
      success: false,
      message: "Failed to fetch products",
      data: [],
      pagination: null,
    };
  }
},






  getOrders: async (page = 1) => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return { success: false, message: "No token found", data: [], pagination: null };

      const response = await axios.get(`${API_BASE_URL}/Cart_Supplier/carts`, {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
        },
      });

      const ordersData = response.data?.data || [];
      const meta = response.data?.meta || {};

      const orders = ordersData.map(order => ({
        id: order.id,
        totalPrice: order.attributes?.total_price || order.attributes?.totalPrice || "0.00",
        createdAt: order.attributes?.createdAt || null,
        cartItems: order.relationships?.cart_items || order.relationships?.cartItems || [],
      }));

      return {
        success: true,
        data: orders,
        pagination: {
          current_page: meta.current_page || 1,
          per_page: meta.per_page || orders.length,
          total: meta.total || orders.length,
          last_page: meta.last_page || 1,
        },
      };

    } catch (error) {
      console.error("Error fetching orders:", error);
      return { success: false, message: "Failed to fetch orders", data: [], pagination: null };
    }
  },





  confirmOrder: async (order) => {
  try {
    const token = localStorage.getItem("token");
    if (!token) return { success: false, message: "No token found", data: null };

    const response = await axios.post(
      `${API_BASE_URL}/Order_Supplier/myorders`, 
      order,                     
      {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
          "Content-Type": "application/json",
        },
      }
    );
    return {
      success: true,
      data: response.data?.data || null,
    };
  } catch (error) {
    console.error("Error creating cart:", error);
    return { success: false, message: "Failed to create cart", data: null };
  }
},



};

export default authService;
