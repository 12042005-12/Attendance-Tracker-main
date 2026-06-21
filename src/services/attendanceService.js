const studentData = {
    name: 'Gayathri Pannala',
    rollNumber: '24J45A1210',
    email: 'gayathriravinderreddy@gmail.com',
    phone: '9876543210'
};

export const getStudent = () => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(studentData);
        },1000);
    });
};