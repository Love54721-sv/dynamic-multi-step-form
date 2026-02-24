export const formSchema = [
  {
    title: "Personal Informatin",
    fields: [
      {
        name: "firstName",
        label: "First Name",
        type: "text",
        validators: {
          required: true
        }
      },
      {
        name: "lastName",
        label: "Last Name",
        type: "text",
        validators: {
          required: true
        }
      },
      {
        name: "phone",
        label: "Phone Number",
        type: "text",
        validators: {
          required: true,
          pattern: "^[0-9]{10}$"
        }
      },
      {
        name: "email",
        label: "Email Address",
        type: "email",
        validators: {
          required: true
        }
      },
      {
        name: "gender",
        label: "Gender",
        type: "select",
        options: [
          { label: "Male", value: "male" },
          { label: "Female", value: "female" },
          { label: "Custom", value: "custom" }
        ],
        validators: {
          required: true
        }
      },
      {
        name: "maritalStatus",
        label: "Marital Status",
        type: "select",
        options: [
          { label: "Single", value: "single" },
          { label: "Married", value: "married" }
        ],
        validators: {
          required: true
        }
      },
      {
        name: "dob",
        label: "Date of Birth",
        type: "date",
        validators: {
          required: true
        }
      },
      {
        name: "fatherName",
        label: "Father's Name",
        type: "text",
        validators: {
          required: true
        }
      }
    ]
  },

  {
    title: "Address Details",
    fields: [
      {
        name: "addressLine1",
        label: "Address Line 1 (House No, Street, Area)",
        type: "text",
        validators: { required: true }
      },
      {
        name: "addressLine2",
        label: "Address Line 2 (Optional)",
        type: "text",
        validators: {}
      },
      {
        name: "landmark",
        label: "Landmark (Optional)",
        type: "text",
        validators: {}
      },
      {
        name: "city",
        label: "City",
        type: "text",
        validators: { required: true }
      },
      {
        name: "state",
        label: "State",
        type: "text",
        validators: { required: true }
      },
      {
        name: "country",
        label: "Country",
        type: "text",
        validators: { required: true }
      },
      {
        name: "pin",
        label: "Pincode",
        type: "text",
        validators: {
          required: true,
          pattern: "^[0-9]{6}$"
        }
      }
    ]
  },

  {
    title: "Preview & Confirmation",
    fields: []
  }
];