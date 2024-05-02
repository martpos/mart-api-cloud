'use strict';
var __awaiter = this && this.__awaiter || function (thisArg, _arguments, P, generator) {
    function adopt(value) {
        return value instanceof P ? value : new P(function (resolve) {
            resolve(value);
        });
    }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) {
            try {
                step(generator.next(value));
            } catch (e) {
                reject(e);
            }
        }
        function rejected(value) {
            try {
                step(generator['throw'](value));
            } catch (e) {
                reject(e);
            }
        }
        function step(result) {
            result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
        }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = this && this.__importDefault || function (mod) {
    return mod && mod.__esModule ? mod : { 'default': mod };
};
Object.defineProperty(exports, '__esModule', { value: true });
exports.cloudinaryUpload = void 0;
const libs_1 = require('..\\libs\\index');
const fs_extra_1 = __importDefault(require('fs-extra'));
const cloudinaryUpload = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const {files, body} = req;
        if (files === null || files === void 0 ? void 0 : files.photo) {
            const tempFilePath = files.photo instanceof Array ? files.photo[0].tempFilePath : files.photo.tempFilePath;
            const cloudinaryUploaded = yield (0, libs_1.cloudinaryUploadFile)(tempFilePath, body);
            yield fs_extra_1.default.remove(tempFilePath);
            return res.status(200).json({
                code: 200,
                message: 'Cloudinary uploaded successfully',
                cloudinaryUploaded
            });
        }
        return res.status(204);
    } catch (error) {
        return res.status(500).json({
            code: 500,
            message: error.message,
            cloudinaryUploaded: null
        });
    }
});
exports.cloudinaryUpload = cloudinaryUpload;