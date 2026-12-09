import { relations } from "drizzle-orm/relations";
import { users, houses, maintenanceOrComplaints, rooms, announcements, roomAssignments, cleaningAreas, cleaningTasks } from "./schema";

export const usersRelations = relations(users, ({many}) => ({
	maintenanceOrComplaints: many(maintenanceOrComplaints),
	announcements: many(announcements),
	roomAssignments: many(roomAssignments),
	cleaningTasks: many(cleaningTasks),
}));

export const maintenanceOrComplaintsRelations = relations(maintenanceOrComplaints, ({one}) => ({
	house: one(houses, {
		fields: [maintenanceOrComplaints.houseId],
		references: [houses.id]
	}),
	room: one(rooms, {
		fields: [maintenanceOrComplaints.roomId],
		references: [rooms.id]
	}),
	user: one(users, {
		fields: [maintenanceOrComplaints.submittedBy],
		references: [users.id]
	}),
}));

export const housesRelations = relations(houses, ({many}) => ({
	maintenanceOrComplaints: many(maintenanceOrComplaints),
	rooms: many(rooms),
	announcements: many(announcements),
	cleaningAreas: many(cleaningAreas),
}));

export const roomsRelations = relations(rooms, ({one, many}) => ({
	maintenanceOrComplaints: many(maintenanceOrComplaints),
	house: one(houses, {
		fields: [rooms.houseId],
		references: [houses.id]
	}),
	roomAssignments: many(roomAssignments),
	cleaningTasks: many(cleaningTasks),
}));

export const announcementsRelations = relations(announcements, ({one}) => ({
	user: one(users, {
		fields: [announcements.createdBy],
		references: [users.id]
	}),
	house: one(houses, {
		fields: [announcements.houseId],
		references: [houses.id]
	}),
}));

export const roomAssignmentsRelations = relations(roomAssignments, ({one}) => ({
	room: one(rooms, {
		fields: [roomAssignments.roomId],
		references: [rooms.id]
	}),
	user: one(users, {
		fields: [roomAssignments.studentId],
		references: [users.id]
	}),
}));

export const cleaningAreasRelations = relations(cleaningAreas, ({one, many}) => ({
	house: one(houses, {
		fields: [cleaningAreas.houseId],
		references: [houses.id]
	}),
	cleaningTasks: many(cleaningTasks),
}));

export const cleaningTasksRelations = relations(cleaningTasks, ({one}) => ({
	cleaningArea: one(cleaningAreas, {
		fields: [cleaningTasks.areaId],
		references: [cleaningAreas.id]
	}),
	room: one(rooms, {
		fields: [cleaningTasks.assignedRoomId],
		references: [rooms.id]
	}),
	user: one(users, {
		fields: [cleaningTasks.createdByEmployeeId],
		references: [users.id]
	}),
}));