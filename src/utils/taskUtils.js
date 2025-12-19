export const calculateTaskStatus = (task) => {
    if (task.status === 'completed') return 'completed';
    // 4 days in milliseconds: 4 * 24 * 60 * 60 * 1000 = 345600000
    const fourDaysMs = 345600000;
    const createdTime = new Date(task.created_at).getTime();
    const currentTime = new Date().getTime();

    if (currentTime > createdTime + fourDaysMs) {
        return 'missed';
    }
    return 'active';
};

export const getExpiryDate = (createdAt) => {
    const date = new Date(createdAt);
    date.setDate(date.getDate() + 4);
    return date.toLocaleDateString();
};

export const TASK_CATEGORIES = {
    GOLDEN: 'golden',
    NOISE: 'noise'
};
