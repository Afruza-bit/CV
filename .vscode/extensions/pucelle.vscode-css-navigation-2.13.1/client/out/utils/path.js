"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.getOutmostWorkspaceURI = getOutmostWorkspaceURI;
exports.getPathExtension = getPathExtension;
exports.generateGlobPatternFromExtensions = generateGlobPatternFromExtensions;
const path = __importStar(require("path"));
/** If a workspace folder contains another, what we need is to return the outmost one. */
function getOutmostWorkspaceURI(folderURI, allFolderURIs) {
    let parentURIs = allFolderURIs.filter(parentURI => folderURI.startsWith(parentURI + '/'));
    parentURIs.sort((a, b) => a.length - b.length);
    return parentURIs[0] || folderURI;
}
/** Get path extension in lowercase, without dot. */
function getPathExtension(filePath) {
    return path.extname(filePath).slice(1).toLowerCase();
}
/** Generate a glob pattern from file extension list. */
function generateGlobPatternFromExtensions(extensions) {
    if (extensions.length > 1) {
        return '**/*.{' + extensions.join(',') + '}';
    }
    else if (extensions.length === 1) {
        return '**/*.' + extensions[0];
    }
    return undefined;
}
//# sourceMappingURL=path.js.map