
export const taskSocket = (io) => {
  io.on("connection", socket => {
    socket.on("taskUpdated", task => {
      io.emit("taskUpdated", task);
    });
  });
};
