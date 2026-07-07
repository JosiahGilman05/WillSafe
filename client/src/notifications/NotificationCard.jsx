import { notificationRegistry } from "./notification.registry";

const NotificationCard = ({
    notification,
    onRemove
}) => {
    const config = notificationRegistry[notification.code];

    if (!config) {
        return null;
    }

    const { Card, services } = config;

    return (
        <Card
            notification={notification}
            onRemove={onRemove}
            {...services}
        />
    );
};

export default NotificationCard;