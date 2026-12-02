import { relations } from "drizzle-orm/relations";
import { users, calendarEvents, houses, maintenanceOrComplaints, rooms, announcements, usersInAuth, roomAssignments, cleaningAreas, cleaningTasks } from "./schema";

export const calendarEventsRelations = relations(calendarEvents, ({one}) => ({
	user_assignedUserId: one(users, {
		fields: [calendarEvents.assignedUserId],
		references: [users.id],
		relationName: "calendarEvents_assignedUserId_users_id"
	}),
	user_createdBy: one(users, {
		fields: [calendarEvents.createdBy],
		references: [users.id],
		relationName: "calendarEvents_createdBy_users_id"
	}),
}));

export const usersRelations = relations(users, ({one, many}) => ({
	calendarEvents_assignedUserId: many(calendarEvents, {
		relationName: "calendarEvents_assignedUserId_users_id"
	}),
	calendarEvents_createdBy: many(calendarEvents, {
		relationName: "calendarEvents_createdBy_users_id"
	}),
	maintenanceOrComplaints: many(maintenanceOrComplaints),
	announcements: many(announcements),
	usersInAuth: one(usersInAuth, {
		fields: [users.authUserId],
		references: [usersInAuth.id]
	}),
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

export const usersInAuthRelations = relations(usersInAuth, ({many}) => ({
	users: many(users),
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