import React, { useState } from "react";

function Dashboard() {
    const [activeTab, setActiveTab] = useState("Profile");

    const tabs = ["Profile", "Settings", "Orders"];

    const ordersData = [
        { id: "#1234", status: "Delivered" },
        { id: "#5678", status: "In Progress" },
        { id: "#9012", status: "Cancelled" },
    ];

    const renderLeftContent = () => (
        <div style={cardStyle}>
            {activeTab === "Profile" && (
                <>
                    <h2>Profile</h2>
                    <p><strong>Name:</strong> Jane Doe</p>
                    <p><strong>Email:</strong> jane.doe@example.com</p>
                    <p><strong>Phone:</strong> +1 234 567 890</p>
                </>
            )}
            {activeTab === "Settings" && (
                <>
                    <h2>Settings</h2>
                    <p>Notifications: <strong>Enabled</strong></p>
                    <p>Theme: <strong>Light</strong></p>
                    <p>Language: <strong>English</strong></p>
                </>
            )}
        </div>
    );

    const renderRightContent = () => (
        <div style={cardStyle}>
            <h2>Orders</h2>
            {ordersData.map((order) => (
                <div key={order.id} style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px" }}>
                    <span>{order.id}</span>
                    <span style={{
                        padding: "2px 8px",
                        borderRadius: "12px",
                        color: "white",
                        backgroundColor: statusColor(order.status),
                        fontSize: "0.9em"
                    }}>
                        {order.status}
                    </span>
                </div>
            ))}
        </div>
    );

    const statusColor = (status) => {
        switch (status) {
            case "Delivered": return "#4CAF50"; // green
            case "In Progress": return "#FFA500"; // orange
            case "Cancelled": return "#f44336"; // red
            default: return "#555";
        }
    }

    const tabStyle = (tab) => ({
        padding: "12px 20px",
        cursor: "pointer",
        fontWeight: activeTab === tab ? "600" : "500",
        color: activeTab === tab ? "#4CAF50" : "#555",
        borderBottom: activeTab === tab ? "3px solid #4CAF50" : "3px solid transparent",
        transition: "all 0.3s ease",
    });

    const containerStyle = {
        display: "flex",
        gap: "20px",
        flexWrap: "wrap",
        marginTop: "20px",
    };

    const cardStyle = {
        flex: "1",
        minWidth: "250px",
        padding: "20px",
        borderRadius: "10px",
        backgroundColor: "#fff",
        boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
    };

    return (
        <div>
            {/* Tabs */}
            <div style={{ display: "flex", gap: "20px", borderBottom: "2px solid #ddd" }}>
                {tabs.map((tab) => (
                    <div
                        key={tab}
                        style={tabStyle(tab)}
                        onClick={() => setActiveTab(tab)}
                        onMouseEnter={(e) => e.target.style.color = "#4CAF50"}
                        onMouseLeave={(e) => e.target.style.color = activeTab === tab ? "#4CAF50" : "#555"}
                    >
                        {tab}
                    </div>
                ))}
            </div>

            {/* Content */}
            <div style={containerStyle}>
                {/* Left column */}
                {activeTab !== "Orders" && renderLeftContent()}

                {/* Right column */}
                {activeTab === "Orders" ? renderRightContent() : renderRightContent()}
            </div>
        </div>
    );
}

export default Dashboard;