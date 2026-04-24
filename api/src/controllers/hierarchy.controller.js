import { GraphProcessor } from '../services/graph.processor.js';

export const processHierarchies = (req, res) => {
  try {
    const { data } = req.body;

    if (!Array.isArray(data)) {
      return res.status(400).json({
        is_success: false,
        error: "'data' must be an array of strings."
      });
    }

    // Process graph
    const result = GraphProcessor.process(data);

    // Final response shape
    const responseBody = {
      is_success: true,
      user_id: "johndoe_17091999", // Ensure this satisfies "fullname_ddmmyyyy"
      email_id: "john.doe@college.edu",
      college_roll_number: "RA2211003010XXX",
      ...result
    };

    return res.status(200).json(responseBody);
  } catch (error) {
    console.error("Error processing hierarchies:", error);
    return res.status(500).json({
      is_success: false,
      error: "Internal server error."
    });
  }
};
