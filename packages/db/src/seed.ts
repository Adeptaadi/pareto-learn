import { prisma } from "./index";

async function main() {
  console.log("Seeding database with high-fidelity Pareto graphs...");

  const demoUser = await prisma.user.upsert({
    where: { email: "demo@paretolearn.com" },
    update: {},
    create: {
      name: "Demo Explorer",
      email: "demo@paretolearn.com",
      password: "$2a$12$eA8bI9/J7uWjFm3K2oOQve.y0u1w2x3y4z5A6B7C8D9E0F1G2H3I4",
      role: "USER",
    },
  });

  // Mechanics Topic matching the design screenshots exactly!
  const mechanicsGraph = {
    id: "node_mechanics_root",
    label: "Mechanics",
    summary: "The branch of classical physics dealing with bodies on which forces or displacements act, and their subsequent effects on their environment.",
    isCore: true,
    importance: 1.0,
    impactScore: 100,
    coverage: "≈ 22% Coverage",
    depth: 0,
    isLeaf: false,
    outerSupporting: [
      { id: "node_laws_motion", label: "Laws of Motion" },
      { id: "node_friction", label: "Friction" },
      { id: "node_momentum", label: "Momentum" },
      { id: "node_rigid_body", label: "Rigid Body" },
      { id: "node_circular_motion", label: "Circular Motion" },
      { id: "node_vectors", label: "Vectors" },
    ],
    children: [
      {
        id: "node_newtons_laws",
        label: "Newton's Laws",
        summary: "Three fundamental laws that describe how forces affect the motion of objects. They form the foundation of classical mechanics and explain most everyday motion.",
        isCore: true,
        importance: 0.94,
        impactScore: 94,
        coverage: "≈ 7%",
        depth: 1,
        isLeaf: false,
        outerSupporting: [
          { id: "node_nl_frames", label: "Inertial Frames" },
          { id: "node_nl_equilibrium", label: "Static Equilibrium" },
          { id: "node_nl_freebody", label: "Free-Body Diagrams" },
        ],
        children: [
          {
            id: "node_law_inertia",
            label: "Law of Inertia",
            summary: "An object continues in its state of rest, or of uniform motion in a straight line, unless acted upon by a net external force.",
            isCore: true,
            importance: 0.92,
            impactScore: 92,
            coverage: "≈ 2%",
            depth: 2,
            isLeaf: false,
            children: [
              {
                id: "node_force",
                label: "Force",
                summary: "An interaction that causes an object to change its velocity, direction, or geometrical construction.",
                isCore: true,
                importance: 0.95,
                impactScore: 95,
                depth: 3,
                isLeaf: false,
                children: [
                  {
                    id: "node_mass",
                    label: "Mass",
                    summary: "A fundamental property of matter that quantifies its resistance to a change in motion (inertia) and determines the strength of its gravitational interaction.",
                    isCore: true,
                    importance: 1.0,
                    impactScore: 100,
                    depth: 4,
                    isLeaf: true,
                    isBedrock: true,
                    formula: {
                      equation: "F = ma",
                      variables: [
                        { symbol: "m", meaning: "mass (kg)" },
                        { symbol: "a", meaning: "acceleration (m/s²)" },
                        { symbol: "F", meaning: "force (N)" },
                      ],
                    },
                    relatedConcepts: ["Inertia", "Force", "Acceleration", "Momentum"],
                    children: [],
                  },
                ],
              },
            ],
          },
          {
            id: "node_law_accel",
            label: "Law of Acceleration (F = ma)",
            summary: "The rate of change of momentum is directly proportional to the applied net force and occurs in the direction of the force.",
            isCore: true,
            importance: 0.96,
            impactScore: 96,
            depth: 2,
            isLeaf: false,
            children: [],
          },
          {
            id: "node_law_reaction",
            label: "Law of Action-Reaction",
            summary: "When one body exerts a force on a second body, the second body simultaneously exerts a force equal in magnitude and opposite in direction on the first body.",
            isCore: true,
            importance: 0.89,
            impactScore: 89,
            depth: 2,
            isLeaf: true,
            children: [],
          },
          {
            id: "node_applications",
            label: "Applications",
            summary: "Engineering and trajectory calculations utilizing systems of Newton's laws.",
            isCore: false,
            importance: 0.5,
            impactScore: 50,
            depth: 2,
            isLeaf: true,
            children: [],
          },
        ],
      },
      {
        id: "node_kinematics",
        label: "Kinematics",
        summary: "The geometry of pure motion without regard to the forces or masses that cause it.",
        isCore: true,
        importance: 0.91,
        impactScore: 91,
        coverage: "≈ 5%",
        depth: 1,
        isLeaf: false,
        outerSupporting: [
          { id: "node_displacement", label: "Displacement" },
          { id: "node_velocity", label: "Instantaneous Velocity" },
          { id: "node_acceleration", label: "Constant Acceleration" },
        ],
        children: [],
      },
      {
        id: "node_work_energy",
        label: "Work-Energy Theorem",
        summary: "The net work done by all forces acting on a particle equals the change in the particle's kinetic energy.",
        isCore: true,
        importance: 0.9,
        impactScore: 90,
        coverage: "≈ 5%",
        depth: 1,
        isLeaf: false,
        outerSupporting: [
          { id: "node_kinetic_energy", label: "Kinetic Energy" },
          { id: "node_potential_energy", label: "Potential Energy" },
          { id: "node_conservative_forces", label: "Conservative Forces" },
        ],
        children: [],
      },
      {
        id: "node_rotational_motion",
        label: "Rotational Motion",
        summary: "Dynamics of rigid bodies rotating around a fixed or instantaneous axis of rotation.",
        isCore: true,
        importance: 0.88,
        impactScore: 88,
        coverage: "≈ 4%",
        depth: 1,
        isLeaf: false,
        outerSupporting: [
          { id: "node_torque", label: "Torque" },
          { id: "node_angular_momentum", label: "Angular Momentum" },
          { id: "node_inertia_tensor", label: "Moment of Inertia" },
        ],
        children: [],
      },
    ],
  };

  await prisma.topic.upsert({
    where: { slug: "mechanics" },
    update: {
      title: "Mechanics",
      description: "Classical Physics Mechanics — understand Newton's Laws, Kinematics, Energy and down to the First Principle of Mass.",
      category: "SCIENCE",
      graph: {
        upsert: {
          create: { rootNode: mechanicsGraph, isAIDraft: false },
          update: { rootNode: mechanicsGraph, isAIDraft: false },
        },
      },
    },
    create: {
      slug: "mechanics",
      title: "Mechanics",
      description: "Classical Physics Mechanics — understand Newton's Laws, Kinematics, Energy and down to the First Principle of Mass.",
      category: "SCIENCE",
      authorId: demoUser.id,
      graph: {
        create: {
          rootNode: mechanicsGraph,
          isAIDraft: false,
        },
      },
    },
  });

  console.log("Seeding Mechanics completed!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
