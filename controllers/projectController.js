'use strict';

// Import model Project yang sudah dibuat lewat Sequelize sebelumnya
const { Project } = require('../models');

module.exports = {
  // 1. GET ALL PROJECTS (Mengambil semua data project)
  async getAllProjects(req, res) {
    try {
      const projects = await Project.findAll({
        order: [['id', 'DESC']] // Urutkan dari project terbaru
      });
      return res.status(200).json({
        success: true,
        message: 'Berhasil mengambil semua data project',
        data: projects
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: 'Gagal mengambil data project',
        error: error.message
      });
    }
  },

  // 2. GET PROJECT BY ID (Mengambil satu data project berdasarkan ID)
  async getProjectById(req, res) {
    try {
      const project = await Project.findByPk(req.params.id);
      if (!project) {
        return res.status(404).json({
          success: false,
          message: 'Data project tidak ditemukan'
        });
      }
      return res.status(200).json({
        success: true,
        message: `Berhasil mengambil data project dengan ID ${req.params.id}`,
        data: project
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: 'Gagal mengambil detail project',
        error: error.message
      });
    }
  },

  // 3. CREATE PROJECT (Menambah data project baru)
  async createProject(req, res) {
    try {
      const { judul, deskripsi, teknologi, url_github, url_demo, gambar } = req.body;
      const newProject = await Project.create({
        judul,
        deskripsi,
        teknologi,
        url_github,
        url_demo,
        gambar
      });
      return res.status(201).json({
        success: true,
        message: 'Project baru berhasil ditambahkan',
        data: newProject
      });
    } catch (error) {
      return res.status(400).json({
        success: false,
        message: 'Gagal menambahkan project baru',
        error: error.message
      });
    }
  },

  // 4. UPDATE PROJECT (Mengubah data project yang sudah ada)
  async updateProject(req, res) {
    try {
      const project = await Project.findByPk(req.params.id);
      if (!project) {
        return res.status(404).json({
          success: false,
          message: 'Data project tidak ditemukan'
        });
      }
      
      const { judul, deskripsi, teknologi, url_github, url_demo, gambar } = req.body;
      await project.update({
        judul,
        deskripsi,
        teknologi,
        url_github,
        url_demo,
        gambar
      });

      return res.status(200).json({
        success: true,
        message: 'Data project berhasil diperbarui',
        data: project
      });
    } catch (error) {
      return res.status(400).json({
        success: false,
        message: 'Gagal memperbarui data project',
        error: error.message
      });
    }
  },

  // 5. DELETE PROJECT (Menghapus data project)
  async deleteProject(req, res) {
    try {
      const project = await Project.findByPk(req.params.id);
      if (!project) {
        return res.status(404).json({
          success: false,
          message: 'Data project tidak ditemukan'
        });
      }

      await project.destroy();
      return res.status(200).json({
        success: true,
        message: 'Data project berhasil dihapus'
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: 'Gagal menghapus data project',
        error: error.message
      });
    }
  }
};